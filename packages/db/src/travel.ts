import {
  priorityMileagePolicy,
  standardMileagePolicy,
  type TravelConfig,
} from '@bam/booking-core/travel';
import { serviceAreaZips } from './service-area-zips';

/**
 * Mileage bands Bailey set on 2026-12-12.
 * Fees are once per visit. Zone 4, manual-review ZIPs, and unknown ZIPs are not free.
 */
export const travelZones: TravelConfig['zones'] = [
  { id: 'zone_1', name: 'Zone 1', minMiles: 0, maxMiles: 25, feeCents: 0, outcome: 'included' },
  { id: 'zone_2', name: 'Zone 2', minMiles: 25, maxMiles: 35, feeCents: 3500, outcome: 'fee' },
  { id: 'zone_3', name: 'Zone 3', minMiles: 35, maxMiles: 45, feeCents: 5000, outcome: 'fee' },
  {
    id: 'zone_4',
    name: 'Zone 4',
    minMiles: 45,
    maxMiles: null,
    feeCents: null,
    outcome: 'custom_quote',
  },
];

export { serviceAreaZips };

const manualReview = new Set([
  'manual_review_required',
  'special_use_no_residential_addresses_review',
]);

/** Rows an admin can edit. Manual-review ZIPs are omitted so they are not auto-priced. */
export const zipZoneMappings = serviceAreaZips.flatMap((row) => {
  if (manualReview.has(row.verificationStatus) || row.preliminaryTier === null) return [];
  return [{ zip: row.zip, zoneId: `zone_${row.preliminaryTier}` }];
});

/**
 * Fee overrides sit above the audit. They do not change miles or preliminary fees.
 * Bailey, 2026-12-15: Berea 40403 is $35 instead of a quote.
 */
export const zipFeeOverrides = [
  { zip: '40403', feeCents: 3500, note: 'Bailey 2026-12-15. Berea is $35 instead of a quote.' },
] as const;

export const travelConfig: TravelConfig = {
  zones: travelZones,
  zips: serviceAreaZips,
  mappings: zipZoneMappings,
  policyForZip: mileagePolicyForZip,
  feeOverrides: zipFeeOverrides,
};

/**
 * Growth markets Bailey exempted on 2026-12-12.
 * Complimentary travel runs through 30 miles, not 25.
 * This list does not change the audited miles in service-area-zips.ts.
 */
export const priorityMarketZips = [
  '40324',
  '40347',
  '40361',
  '40383',
  '40475',
  '40356',
  '40391',
] as const;

export function isPriorityMarketZip(zip: string): boolean {
  return (priorityMarketZips as readonly string[]).includes(zip);
}

export function mileagePolicyForZip(zip: string) {
  return isPriorityMarketZip(zip) ? priorityMileagePolicy : standardMileagePolicy;
}

export const travelCopy = {
  basedOnZip: 'The travel fee is based on the ZIP.',
  preliminary: 'The travel fee is based on the ZIP.',
  included: 'Travel is included for this ZIP, once for the visit.',
  custom:
    'This ZIP is beyond 45 miles or is not on our list. You can request a quote. It is not turned away. Travel is still once for the visit.',
  review: 'This ZIP is not on our list. You can request a quote. It is not turned away.',
  manualReview:
    'This ZIP needs a manual check before we set a travel fee. You can request a quote. It is not turned away.',
  spanning: 'The travel fee is based on the ZIP.',
  priorityLikely: 'The travel fee is based on the ZIP.',
  priorityFee: 'The travel fee is based on the ZIP.',
} as const;

/**
 * Priority ZIPs still use the 30-mile table, applied to the ZIP-center miles
 * inside assessTravel. This sentence no longer waits on a street address.
 * It does not change the audited miles.
 */
export function preliminaryPriorityMessage(zip: string): string | null {
  const normalized = zip.trim();
  if (!isPriorityMarketZip(normalized)) return null;
  const row = serviceAreaZips.find((item) => item.zip === normalized);
  if (!row) return null;
  return travelCopy.basedOnZip;
}
