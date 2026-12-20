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
      'A complete clean inside and out. Wax on the paint, a vacuumed cabin, and no machine polish.',
    bookable: true,
    pricedOnUrable: true,
    durationMin: 160,
    durationLabel: 'About 2 hours 40 minutes',
    audience: 'Daily drivers that need the whole car brought back in one visit.',
    result:
      'The paint is hand washed and waxed, the wheels are dressed, and the cabin is vacuumed and wiped down so you can get back in without a dusty wheel.',
    inclusions: [
      'Hand wash, with wax on the paint',
      'Wheels and tires cleaned',
      'Tires dressed',
      'Interior vacuum',
      'Air blowout of cup holders and crevices',
      'Dash, panels, and console cleaned',
      'Windows inside and out',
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
      'The Essentials clean, plus a Gtechniq 6-month ceramic sealant. Cloth seats and carpets are dry shampooed, not extracted. Machine polishing is not included. Pet hair removal is an add-on.',
    bookable: true,
    pricedOnUrable: true,
    popular: true,
    durationMin: 180,
    durationLabel: 'About 3 hours',
    audience: 'Owners who want the clean to last longer than the next rain.',
    result:
      'Paint sealed for about six months, leather exfoliated, and cloth seats and carpets dry shampooed instead of extracted.',
    inclusions: [
      'Hand wash',
      'Wheels and tires cleaned',
      'Tires dressed',
      'Gtechniq 6-month ceramic sealant',
      'Interior vacuum',
      'Air blowout of cup holders and crevices',
      'Dash, panels, and console cleaned, with UV protectant',
      'Windows inside and out',
      'Door jambs cleaned',
      'Cloth seats and carpets dry shampooed',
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
      'The Deluxe clean, plus one machine-polish step and a steamed cabin. Cloth seats and carpets are shampooed with heated extraction. Machine polishing needs dry conditions and temperatures above 40°F.',
    bookable: true,
    pricedOnUrable: true,
    durationMin: 300,
    durationLabel: 'About 5 hours',
    audience: 'Paint that looks tired in the sun and a cabin that needs a steam, not a wipe.',
    result:
      'Clearer paint after a single polish pass, Gtechniq sealant on top, and seats and carpets that have been shampooed with heated extraction and steam.',
    inclusions: [
      'Hand wash',
      'Wheels and tires cleaned',
      'Tires dressed',
      'Gtechniq 6-month ceramic sealant',
      'Single-step machine polish and paint enhancement',
      'Interior vacuum',
      'Air blowout of cup holders and crevices',
      'Full interior steam clean and cabin decontamination',
      'Dash, panels, and console cleaned, with UV protectant',
      'Windows inside and out',
      'Door jambs cleaned',
      'Cloth seats and carpets shampooed with heated extraction and steam',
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
    summary:
      'A cabin refresh: vacuum, wipe-down, interior glass, and door jambs. Seats are not shampooed.',
    bookable: true,
    pricedOnUrable: true,
    durationMin: 120,
    durationLabel: 'About 2 hours',
    audience: 'Cabins that are dusty and fingerprinted, not stained through.',
    result:
      'Dust out of the crevices, glass you can see through, and plastics that do not feel grimy. Seats are vacuumed, not shampooed.',
    inclusions: [
      'Interior vacuum',
      'Air blowout of cup holders and crevices',
      'Dash, panels, and console cleaned',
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
      'The Essentials interior, plus a dry shampoo on cloth seats and carpets, leather exfoliated, and UV protectant on the panels. Pet hair removal is an add-on.',
    bookable: true,
    pricedOnUrable: true,
    durationMin: 180,
    durationLabel: 'About 3 hours',
    audience: 'Family cars, light mess, and leather that has gone dull.',
    result:
      'Cloth seats and carpets dry shampooed, leather exfoliated, and UV protectant on the dash and panels.',
    inclusions: [
      'Interior vacuum',
      'Air blowout of cup holders and crevices',
      'Dash, panels, and console cleaned, with UV protectant',
      'Interior windows cleaned',
      'Door jambs cleaned',
      'Cloth seats and carpets dry shampooed',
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
    summary: 'A hand wash, wheels and tires, and ceramic sealant on the paint. No machine polish.',
    bookable: true,
    pricedOnUrable: true,
    durationMin: 120,
    durationLabel: 'About 2 hours',
    audience: 'Paint that is clean enough to protect, not correct.',
    result:
      'A hand-washed body, dressed tires, and ceramic sealant so the next rain beads. Windows and door jambs are cleaned so the edges are not skipped.',
    inclusions: [
      'Hand wash',
      'Wheels and tires cleaned',
      'Tires dressed',
      'Ceramic sealant on the paint',
      'Windows inside and out',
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
      'The exterior wash and sealant, plus one machine-polish step. Machine polishing needs dry conditions and temperatures above 40°F.',
    bookable: true,
    pricedOnUrable: true,
    durationMin: 180,
    durationLabel: 'About 3 hours',
    audience: 'Paint that looks dull or lightly marked in daylight.',
    result: 'Clearer paint after a single polish pass, then a Gtechniq 6-month ceramic sealant.',
    inclusions: [
      'Hand wash',
      'Wheels and tires cleaned',
      'Tires dressed',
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
    'Pet Hair Removal',
    5000,
    'Extra time pulling pet hair out of cloth and carpet.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000005',
    'headlight-restoration',
    'Headlight Restoration',
    9900,
    'Both headlights. For lenses that have gone cloudy.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000006',
    'stain-odor',
    'Stain Removal',
    9900,
    'Stain removal is not guaranteed. Heated extraction may be used.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000011',
    'ceramic-sealant',
    'Ceramic Sealant',
    4000,
    'Add-on sealant when the service does not already include it.',
    { popular: true },
  ),
  addon(
    '20000000-0000-4000-8000-000000000012',
    'hot-mess',
    'Hot Mess!',
    4000,
    'Extra time for a messy interior.',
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
    'Interior Air Purification',
    9900,
    'For smells that vacuuming will not touch.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000016',
    'leather-conditioning',
    'Leather Conditioning',
    5000,
    'Conditioner after the leather has been cleaned.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000017',
    'uv-dressing',
    'Interior Dressing and UV Protectant',
    3500,
    'Dressing for plastics when the service does not include it.',
  ),
  addon(
    '20000000-0000-4000-8000-000000000018',
    'truck-bed',
    'Truck Bed Cleaning',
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
  extra?: { popular?: boolean },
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
    popular: extra?.popular,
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

export function highestPriceCents(prices: Prices): number | null {
  const amounts = Object.values(prices).filter((amount): amount is number => amount !== null);
  if (amounts.length === 0) return null;
  return Math.max(...amounts);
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
