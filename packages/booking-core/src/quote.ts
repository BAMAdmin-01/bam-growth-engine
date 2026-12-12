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
  amountCents: number | null;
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

export interface VisitQuote extends Quote {
  vehicleCount: number;
  /** Null when mileage is not classified yet. Not the same as $0. */
  travelFeeCents: number | null;
  travelPending: boolean;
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

  const blocked = reasons.some(
    (reason) => reason === 'service_not_bookable' || reason === 'addon_not_bookable',
  );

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

/**
 * Travel is one line for the visit. Vehicle count changes the service lines only.
 * A pending travel fee is left off the subtotal. It is not treated as free.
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
  placeholder: { enabled: boolean; amountCents: number } | null;
}): VisitQuote {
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

  const lines = vehicleQuotes.flatMap((quote) => quote.lines);
  const missing = vehicleQuotes.some((quote) => quote.subtotalCents === null);
  let subtotalCents: number | null = null;
  if (!missing && input.vehicles.length > 0) {
    subtotalCents = vehicleQuotes.reduce((sum, quote) => sum + (quote.subtotalCents ?? 0), 0);
    if (!input.travelPending && input.travelFeeCents !== null) {
      const fee = assertCents(input.travelFeeCents, 'travel fee');
      lines.push({ serviceId: 'travel', name: 'Travel', amountCents: fee });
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

  const blocked = reasons.some(
    (reason) => reason === 'service_not_bookable' || reason === 'addon_not_bookable',
  );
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
    travelFeeCents: input.travelPending ? null : input.travelFeeCents,
    travelPending: input.travelPending,
  };
}

export function placeholderCheckoutAllowed(env: {
  production: boolean;
  allowFlag: boolean;
}): boolean {
  return !env.production && env.allowFlag;
}
