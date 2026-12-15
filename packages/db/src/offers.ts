import type { CatalogService, SizeClassId } from '@bam/booking-core/quote';

export type Prices = Record<SizeClassId, number | null>;

function flat(cents: number): Prices {
  return {
    car: cents,
    suv: cents,
    truck: cents,
    large_suv: cents,
    large_truck: cents,
    minivan: cents,
  };
}

export interface ServiceOffer extends CatalogService {
  /** Which marketing page lists this offer. */
  group: 'full' | 'interior' | 'exterior' | 'addon';
  durationMin: number | null;
  durationLabel: string;
  audience: string;
  /** What the vehicle looks and feels like after. Original, not a competitor's line. */
  result: string;
  inclusions: string[];
  /** True when every size price came from the public Urable shop. */
  pricedOnUrable: boolean;
  popular?: boolean;
}

const URABLE = 'https://app.urable.com/virtual-shop/olVdEEwfde1Mfb4ymXNW';

export const priceSourceUrl = URABLE;

/**
 * Native gift-card checkout stays off.
 * externalUrl is null until a gift-card-specific Urable link is confirmed.
 * priceSourceUrl is the service shop, not that link.
 */
export const giftCardPurchase = {
  nativeCheckoutEnabled: false,
  externalUrl: null as string | null,
};

export const services: ServiceOffer[] = [
  {
    id: '20000000-0000-4000-8000-000000000001',
    slug: 'essentials',
    name: 'Essentials Detail',
    kind: 'package',
    group: 'full',
    summary:
      'Exterior wax protection and a standard interior cleaning, for a car that needs a full reset without paint correction.',
    bookable: true,
    pricedOnUrable: true,
    durationMin: 160,
    durationLabel: 'About 2 hours 40 minutes',
    audience: 'Daily drivers that need the whole car brought back in one visit.',
    result:
      'Paint rinsed clean, glass clear, and a cabin you can sit in without wiping the wheel first. Wax is on the paint. The headliner is left alone unless you ask.',
    inclusions: [
      'Exterior hand wash',
      'Exterior wax protection',
      'Wheels and tires cleaned, tires dressed',
      'Standard interior cleaning: vacuum, surfaces, cup holders, and crevices',
      'Interior and exterior windows',
      'Door jambs cleaned',
    ],
    prices: {
      car: 24900,
      suv: 26900,
      truck: 26900,
      large_suv: 28900,
      large_truck: 28900,
      minivan: 29900,
    },
  },
  {
    id: '20000000-0000-4000-8000-000000000007',
    slug: 'deluxe',
    name: 'Deluxe Detail',
    kind: 'package',
    group: 'full',
    summary:
      'Deeper interior cleaning with shampoo and heated extraction, plus a six-month ceramic sealant. Machine polishing is not included. Pet hair removal is an add-on.',
    bookable: true,
    pricedOnUrable: true,
    popular: true,
    durationMin: 180,
    durationLabel: 'About 3 hours',
    audience: 'Owners who want the clean to last longer than the next rain.',
    result:
      'Seats and carpets extracted, not just vacuumed, and paint that sheds water for months under a Gtechniq 6-month ceramic sealant.',
    inclusions: [
      'Exterior hand wash',
      'Wheels and tires cleaned, tires dressed',
      'Gtechniq 6-month ceramic sealant',
      'Interior vacuum and crevice blowout',
      'Panels, dashboard, and console cleaned, with UV protectant',
      'Interior and exterior windows',
      'Door jambs cleaned',
      'Cloth seats and carpets shampooed with heated extraction',
      'Leather seats exfoliated',
    ],
    prices: {
      car: 31900,
      suv: 33900,
      truck: 33900,
      large_suv: 35900,
      large_truck: 35900,
      minivan: 37900,
    },
  },
  {
    id: '20000000-0000-4000-8000-000000000008',
    slug: 'bam-detail',
    name: 'BAM Detail',
    kind: 'package',
    group: 'full',
    summary:
      'Deep clean plus a single-step machine polish when the paint needs more than a wash. Machine polishing needs dry conditions and temperatures above 40°F.',
    bookable: true,
    pricedOnUrable: true,
    durationMin: 300,
    durationLabel: 'About 5 hours',
    audience: 'Paint that looks tired in the sun and a cabin that needs a steam, not a wipe.',
    result:
      'A smoother, clearer finish from one machine-polish step, sealant on top, and an interior that has been steamed as well as shampooed. This is the long visit.',
    inclusions: [
      'Exterior hand wash',
      'Wheels and tires cleaned, tires dressed',
      'Gtechniq 6-month ceramic sealant',
      'Single-step machine polish and paint enhancement',
      'Interior vacuum and crevice blowout',
      'Full interior steam clean and cabin decontamination',
      'Panels, dashboard, and console cleaned, with UV protectant',
      'Interior and exterior windows',
      'Door jambs cleaned',
      'Cloth seats and carpets shampooed and steam cleaned',
      'Leather seats exfoliated',
    ],
    prices: {
      car: 44900,
      suv: 49900,
      truck: 49900,
      large_suv: 54900,
      large_truck: 54900,
      minivan: 59900,
    },
  },
  {
    id: '20000000-0000-4000-8000-000000000002',
    slug: 'interior',
    name: 'Essentials Interior',
    kind: 'package',
    group: 'interior',
    summary: 'A cabin refresh: vacuum, surfaces, glass, and jambs. Not a shampoo.',
    bookable: true,
    pricedOnUrable: true,
    durationMin: 120,
    durationLabel: 'About 2 hours',
    audience: 'Cabins that are dusty and fingerprinted, not stained through.',
    result:
      'Dust out of the crevices, glass you can see through, and plastics that don’t feel grimy. Seats are vacuumed, not extracted.',
    inclusions: [
      'Interior vacuum',
      'Air blowout of cup holders and crevices',
      'Panels, dashboard, and console cleaned',
      'Interior windows cleaned',
      'Door jambs cleaned',
    ],
    prices: {
      car: 17900,
      suv: 19900,
      truck: 19900,
      large_suv: 22900,
      large_truck: 22900,
      minivan: 24900,
    },
  },
  {
    id: '20000000-0000-4000-8000-000000000009',
    slug: 'interior-deluxe',
    name: 'Deluxe Interior',
    kind: 'package',
    group: 'interior',
    summary:
      'Deeper cabin cleaning: shampoo and heated extraction on cloth, and an exfoliation on leather. Pet hair removal is an add-on.',
    bookable: true,
    pricedOnUrable: true,
    durationMin: 180,
    durationLabel: 'About 3 hours',
    audience: 'Family cars, pet hair that is light, and leather that has gone dull.',
    result:
      'Seats and carpets that have been shampooed, leather that has been worked, and UV protectant on the panels so the dash is not left bare.',
    inclusions: [
      'Interior vacuum and crevice blowout',
      'Panels, dashboard, and console cleaned, with UV protectant',
      'Interior windows cleaned',
      'Door jambs cleaned',
      'Cloth seats and carpets shampooed with heated extraction',
      'Leather seats exfoliated',
    ],
    prices: {
      car: 24900,
      suv: 26900,
      truck: 26900,
      large_suv: 29900,
      large_truck: 29900,
      minivan: 32900,
    },
  },
  {
    id: '20000000-0000-4000-8000-000000000003',
    slug: 'exterior',
    name: 'Deluxe Exterior',
    kind: 'package',
    group: 'exterior',
    summary: 'Hand wash, wheels, jambs, and a ceramic sealant. No machine polish.',
    bookable: true,
    pricedOnUrable: true,
    durationMin: 120,
    durationLabel: 'About 2 hours',
    audience: 'Paint that is clean enough to protect, not correct.',
    result:
      'A hand-washed body, dressed tires, and sealant that makes the next rain bead. Windows and door jambs are included so the edges are not skipped.',
    inclusions: [
      'Exterior hand wash',
      'Wheels and tires cleaned, tires dressed',
      'Ceramic sealant applied',
      'Interior and exterior windows cleaned',
      'Door jambs cleaned',
    ],
    prices: {
      car: 19900,
      suv: 20900,
      truck: 21900,
      large_suv: 22900,
      large_truck: 22900,
      minivan: 23900,
    },
  },
  {
    id: '20000000-0000-4000-8000-000000000010',
    slug: 'bam-exterior',
    name: 'BAM Exterior',
    kind: 'package',
    group: 'exterior',
    summary:
      'The exterior clean plus one machine-polish step and a six-month sealant. Machine polishing needs dry conditions and temperatures above 40°F.',
    bookable: true,
    pricedOnUrable: true,
    durationMin: 180,
    durationLabel: 'About 3 hours',
    audience: 'Paint that looks dull or lightly marked in daylight.',
    result:
      'Clearer paint after a single polish pass, then Gtechniq sealant so the gloss is not only for the driveway photo.',
    inclusions: [
      'Exterior hand wash',
      'Wheels and tires cleaned, tires dressed',
      'Gtechniq 6-month ceramic sealant',
      'Single-step machine polish and paint enhancement',
      'Exterior windows cleaned',
    ],
    prices: {
      car: 39900,
      suv: 41900,
      truck: 44900,
      large_suv: 47900,
      large_truck: 47900,
      minivan: 47900,
    },
  },
  addon(
    '20000000-0000-4000-8000-000000000004',
    'pet-hair',
    'Pet hair removal',
    5000,
    'Extra time pulling pet hair out of cloth and carpet.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000005',
    'headlight-restoration',
    'Headlight restoration',
    9900,
    'Both headlights. For lenses that have gone cloudy.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000006',
    'stain-odor',
    'Stain removal',
    9900,
    'Targeted stain work. Not a whole-cabin shampoo.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000011',
    'ceramic-sealant',
    'Ceramic sealant',
    4000,
    'Add-on sealant when the service does not already include it.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000012',
    'hot-mess',
    'Hot mess',
    3500,
    'A smaller extra mess than a full wrecked interior.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000013',
    'its-wrecked',
    "It's wrecked",
    7500,
    'Heavy interior mess beyond a normal detail.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000014',
    'shampooing',
    'Shampooing',
    6500,
    'Shampoo when the service does not already include it.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000015',
    'air-purification',
    'Interior air purification',
    9900,
    'For smells that vacuuming will not touch.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000016',
    'leather-conditioning',
    'Leather conditioning',
    5000,
    'Conditioner after the leather has been cleaned.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000017',
    'uv-dressing',
    'Interior dressing and UV protectant',
    3500,
    'Dressing for plastics when the service does not include it.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000018',
    'truck-bed',
    'Truck bed cleaning',
    7500,
    'The bed, priced on its own. Not included in a cab detail.',
  ),
];

function addon(
  id: string,
  slug: string,
  name: string,
  cents: number,
  summary: string,
): ServiceOffer {
  return {
    id,
    slug,
    name,
    kind: 'addon',
    group: 'addon',
    summary,
    bookable: true,
    pricedOnUrable: true,
    durationMin: null,
    durationLabel: 'Added to the visit',
    audience: 'Only if the car needs it.',
    result: summary,
    inclusions: [summary],
    prices: flat(cents),
  };
}

export function lowestPriceCents(prices: Prices): number | null {
  const amounts = Object.values(prices).filter((amount): amount is number => amount !== null);
  if (amounts.length === 0) return null;
  return Math.min(...amounts);
}

export function formatPrice(cents: number | null): string {
  if (cents === null) return 'Price on request';
  const dollars = Math.floor(cents / 100);
  const rest = (cents % 100).toString().padStart(2, '0');
  return `$${dollars}.${rest}`;
}

export function formatFromPrice(cents: number | null): string {
  if (cents === null) return 'Price on request';
  return `From ${formatPrice(cents)}`;
}

export const packages = services.filter((service) => service.kind === 'package');
export const addons = services.filter((service) => service.kind === 'addon');

/** Lowest Urable package price. Interior essentials, car. */
export const startingAtCents = 17900;

export const maintenancePlans = [
  {
    id: '30000000-0000-4000-8000-000000000001',
    slug: 'maintenance-biweekly',
    name: 'Bi-weekly maintenance',
    amountCents: 9900,
    durationLabel: 'Typically 1–2 hours',
    frequency: 'Every two weeks',
    source: 'website' as const,
    sized: false,
    inclusions: [
      'Vacuum floors, trunk, and cloth seats',
      'Wipe floor mats, leather, console, cup holders, crevices, and vents',
      'Clean interior trim, plastics, door jambs, and glass inside and out',
      'Foam-cannon wash and two-bucket hand wash',
      'Hand-wash wheels and tires, no-sling tire dressing, spray wax',
    ],
  },
  {
    id: '30000000-0000-4000-8000-000000000002',
    slug: 'maintenance-monthly',
    name: 'Monthly maintenance',
    amountCents: 14900,
    durationLabel: 'Typically 1–2 hours',
    frequency: 'Monthly',
    source: 'website' as const,
    sized: false,
    inclusions: [
      'The bi-weekly interior and exterior steps',
      'Paint decontamination for light bugs, tar, and grime',
    ],
  },
];

export const giftCardMenu = [
  { name: 'Deluxe Interior Detail card', listCents: 25900, saleCents: 23310 },
  { name: 'Deluxe Full Detail card', listCents: 33900, saleCents: 30510 },
  { name: '$55 eGift card', listCents: 5500, saleCents: 5000 },
  { name: '$110 eGift card', listCents: 11000, saleCents: 10000 },
  { name: '$165 eGift card', listCents: 16500, saleCents: 15000 },
  { name: '$275 eGift card', listCents: 27500, saleCents: 25000 },
  { name: '$400 eGift card', listCents: 40000, saleCents: 35000 },
  { name: '$550 eGift card', listCents: 55000, saleCents: 45000 },
];

/** Hero promo slot. Empty until Bailey turns a campaign on. */
export const activeOffer: null | { title: string; detail: string; href: string } = null;
