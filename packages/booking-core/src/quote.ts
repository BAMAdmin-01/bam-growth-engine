import { addonOfferedWithService } from './addons';
import { assertCents, formatCents, percentOfCents } from './money';

export { formatCents };

/** Vehicle sizes as BAM's public Urable shop names them. */
export const SIZE_CLASS_IDS = [
  'car',
  'suv',
  'truck',
  'large_suv',
  'large_truck',
  'minivan',
] as const;

export type SizeClassId = (typeof SIZE_CLASS_IDS)[number];

export interface CatalogService {
  id: string;
  slug: string;
  name: string;
  kind: 'package' | 'addon';
  summary: string;
  bookable: boolean;
  /** Null means the price is not set. Do not invent one. */
  prices: Record<SizeClassId, number | null>;
}

export interface QuoteLine {
  serviceId: string;
  name: string;
  /** Discount lines store the positive amount taken off. Callers render the minus. */
  amountCents: number | null;
  kind?: 'charge' | 'discount';
}

export interface Quote {
  lines: QuoteLine[];
  subtotalCents: number | null;
  depositCents: number | null;
  totalCents: number | null;
  purchasable: boolean;
  placeholderDeposit: boolean;
  reasons: string[];
}

export interface VisitVehicleQuote {
  /** Position in the request, before the price sort. */
  index: number;
  fullPrice: boolean;
  subtotalCents: number | null;
  discountCents: number;
  totalCents: number | null;
  lines: QuoteLine[];
}

export interface VisitQuote extends Quote {
  vehicleCount: number;
  vehicles: VisitVehicleQuote[];
  discountCents: number;
  /** Null when mileage is not classified yet. Not the same as $0. */
  travelFeeCents: number | null;
  travelPending: boolean;
  /** The real deposit percent of the final total. Staging still charges the $1 placeholder. */
  calculatedDepositCents: number | null;
}

export function quoteSelection(input: {
  packageService: CatalogService;
  sizeClassId: SizeClassId;
  addons: CatalogService[];
  /** Null until Bailey confirms the deposit policy (D3). */
  depositBasisPoints: number | null;
  placeholder: { enabled: boolean; amountCents: number } | null;
}): Quote {
  const lines: QuoteLine[] = [
    {
      serviceId: input.packageService.id,
      name: input.packageService.name,
      amountCents: input.packageService.prices[input.sizeClassId],
    },
    ...input.addons.map((addon) => ({
      serviceId: addon.id,
      name: addon.name,
      amountCents: addon.prices[input.sizeClassId],
    })),
  ];

  const reasons: string[] = [];
  if (!input.packageService.bookable || input.packageService.kind !== 'package') {
    reasons.push('service_not_bookable');
  }
  if (input.addons.some((addon) => addon.kind !== 'addon' || !addon.bookable)) {
    reasons.push('addon_not_bookable');
  }
  if (
    input.addons.some(
      (addon) => !addonOfferedWithService(addon.slug, input.packageService.slug, input.sizeClassId),
    )
  ) {
    reasons.push('addon_not_offered');
  }

  const missing = lines.some((line) => line.amountCents === null);
  let subtotalCents: number | null = null;
  if (!missing) {
    subtotalCents = lines.reduce((sum, line) => sum + assertCents(line.amountCents ?? 0), 0);
  } else {
    reasons.push('price_tbd');
  }

  let depositCents: number | null = null;
  let placeholderDeposit = false;
  if (subtotalCents !== null && input.depositBasisPoints !== null) {
    depositCents = percentOfCents(subtotalCents, input.depositBasisPoints);
  } else if (subtotalCents !== null && input.depositBasisPoints === null) {
    reasons.push('deposit_policy_tbd');
  }

  if (
    depositCents === null &&
    input.placeholder?.enabled &&
    !reasons.includes('service_not_bookable') &&
    !reasons.includes('addon_not_bookable')
  ) {
    depositCents = assertCents(input.placeholder.amountCents, 'placeholder deposit');
    placeholderDeposit = true;
    reasons.push('placeholder_test_deposit');
  }

  const blocked = reasons.some((reason) => quoteBlocked(reason));

  return {
    lines,
    subtotalCents,
    depositCents: blocked ? null : depositCents,
    totalCents: subtotalCents,
    purchasable: !blocked && depositCents !== null,
    placeholderDeposit: !blocked && placeholderDeposit,
    reasons,
  };
}

function discountPercentLabel(basisPoints: number): string {
  const percent = basisPoints / 100;
  const text = Number.isInteger(percent) ? String(percent) : percent.toFixed(2);
  return `${text}% multi-vehicle discount`;
}

/**
 * Travel is one line for the visit. The highest pre-discount vehicle total is
 * full price. Every later vehicle, after sorting by that total descending,
 * takes the multi-vehicle discount. Travel is never discounted and never
 * repeated per vehicle. A pending travel fee stays off the subtotal.
 */
export function quoteVisit(input: {
  vehicles: Array<{
    packageService: CatalogService;
    sizeClassId: SizeClassId;
    addons: CatalogService[];
  }>;
  travelFeeCents: number | null;
  travelPending: boolean;
  depositBasisPoints: number | null;
  /** Shown even when staging charges the $1 placeholder instead. */
  displayDepositBasisPoints?: number | null;
  /** 1000 = 10%. Defaults to the confirmed BAM rate. Pass 0 to price every vehicle in full. */
  multiVehicleDiscountBasisPoints?: number;
  placeholder: { enabled: boolean; amountCents: number } | null;
}): VisitQuote {
  const discountBasisPoints = input.multiVehicleDiscountBasisPoints ?? 1000;
  const vehicleQuotes = input.vehicles.map((vehicle) =>
    quoteSelection({
      packageService: vehicle.packageService,
      sizeClassId: vehicle.sizeClassId,
      addons: vehicle.addons,
      depositBasisPoints: null,
      placeholder: null,
    }),
  );
  const reasons = [...new Set(vehicleQuotes.flatMap((quote) => quote.reasons))];
  if (input.vehicles.length === 0) reasons.push('service_not_bookable');
  if (input.travelPending) reasons.push('travel_review');

  const missing = vehicleQuotes.some((quote) => quote.subtotalCents === null);
  const ranked = vehicleQuotes
    .map((quote, index) => ({ quote, index }))
    .sort(
      (a, b) => (b.quote.subtotalCents ?? -1) - (a.quote.subtotalCents ?? -1) || a.index - b.index,
    );
  const fullPriceIndex = ranked[0]?.index ?? -1;
  const pricedVehicles: VisitVehicleQuote[] = vehicleQuotes.map((quote, index) => {
    const subtotalCents = quote.subtotalCents;
    const discountCents =
      !missing &&
      subtotalCents !== null &&
      input.vehicles.length > 1 &&
      index !== fullPriceIndex &&
      discountBasisPoints > 0
        ? percentOfCents(subtotalCents, discountBasisPoints)
        : 0;
    const lines = [...quote.lines];
    if (discountCents > 0) {
      lines.push({
        serviceId: `multi-vehicle-discount:${index}`,
        name: discountPercentLabel(discountBasisPoints),
        amountCents: discountCents,
        kind: 'discount',
      });
    }
    return {
      index,
      fullPrice: index === fullPriceIndex || input.vehicles.length < 2 || discountBasisPoints === 0,
      subtotalCents,
      discountCents,
      totalCents: subtotalCents === null ? null : subtotalCents - discountCents,
      lines,
    };
  });

  const lines = pricedVehicles.flatMap((vehicle) => vehicle.lines);
  const discountCents = pricedVehicles.reduce((sum, vehicle) => sum + vehicle.discountCents, 0);
  let subtotalCents: number | null = null;
  if (!missing && input.vehicles.length > 0) {
    subtotalCents = pricedVehicles.reduce((sum, vehicle) => sum + (vehicle.totalCents ?? 0), 0);
    if (!input.travelPending && input.travelFeeCents !== null) {
      const fee = assertCents(input.travelFeeCents, 'travel fee');
      lines.push({ serviceId: 'travel', name: 'Travel', amountCents: fee, kind: 'charge' });
      subtotalCents += fee;
    }
  }

  let depositCents: number | null = null;
  let placeholderDeposit = false;
  if (subtotalCents !== null && input.depositBasisPoints !== null) {
    depositCents = percentOfCents(subtotalCents, input.depositBasisPoints);
  } else if (subtotalCents !== null && input.depositBasisPoints === null) {
    reasons.push('deposit_policy_tbd');
  }

  const displayRate = input.displayDepositBasisPoints ?? null;
  const calculatedDepositCents =
    subtotalCents !== null && displayRate !== null
      ? percentOfCents(subtotalCents, displayRate)
      : depositCents;

  const blocked = reasons.some((reason) => quoteBlocked(reason));
  if (
    depositCents === null &&
    input.placeholder?.enabled &&
    !blocked &&
    input.vehicles.length > 0
  ) {
    depositCents = assertCents(input.placeholder.amountCents, 'placeholder deposit');
    placeholderDeposit = true;
    reasons.push('placeholder_test_deposit');
  }

  return {
    lines,
    subtotalCents,
    depositCents: blocked ? null : depositCents,
    totalCents: subtotalCents,
    purchasable: !blocked && depositCents !== null && input.vehicles.length > 0,
    placeholderDeposit: !blocked && placeholderDeposit,
    reasons,
    vehicleCount: input.vehicles.length,
    vehicles: pricedVehicles,
    discountCents,
    travelFeeCents: input.travelPending ? null : input.travelFeeCents,
    travelPending: input.travelPending,
    calculatedDepositCents: blocked ? null : calculatedDepositCents,
  };
}

function quoteBlocked(reason: string): boolean {
  return (
    reason === 'service_not_bookable' ||
    reason === 'addon_not_bookable' ||
    reason === 'addon_not_offered'
  );
}

export function placeholderCheckoutAllowed(env: {
  production: boolean;
  allowFlag: boolean;
}): boolean {
  return !env.production && env.allowFlag;
}
