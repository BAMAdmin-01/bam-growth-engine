import {
  feeForUnroundedMiles,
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

export const travelConfig: TravelConfig = {
  zones: travelZones,
  zips: serviceAreaZips,
  mappings: zipZoneMappings,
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
  preliminary:
    'ZIP classifications are a preliminary estimate. Actual driving mileage determines the final travel fee.',
  included: 'Zone 1. Preliminary travel fee $0, once for this visit.',
  custom:
    'This distance needs a custom quote. We will confirm the travel fee. It is charged once for the visit, not per vehicle.',
  review:
    'This ZIP is not on the preliminary list. It does not qualify for free travel, and it is not turned away. We will confirm the travel fee.',
  manualReview:
    'This ZIP is on the list, but it needs a manual check before we set a travel fee. It is not free, and it is not turned away.',
  spanning:
    'This ZIP covers more than one travel zone. The final travel fee, or complimentary travel, is confirmed when you enter the service address. The ZIP alone does not set it.',
  priorityLikely:
    'This is a priority area. Complimentary travel is likely when the drive is within 30 miles. The final travel fee is determined by verifying the actual service address. The ZIP alone does not guarantee it.',
  priorityFee:
    'This is a priority area. The ZIP estimate follows the 30-mile complimentary rule, and a fee may apply beyond that. The final travel fee is determined by verifying the actual service address. The ZIP alone does not guarantee it.',
} as const;

/**
 * Customer copy for a priority ZIP before the street address is known.
 * Uses the audited representative miles with the 30-mile rule. Does not change
 * those miles, and does not lock a fee while the ZIP spans more than one zone.
 */
export function preliminaryPriorityMessage(zip: string): string | null {
  const normalized = zip.trim();
  if (!isPriorityMarketZip(normalized)) return null;
  const row = serviceAreaZips.find((item) => item.zip === normalized);
  if (!row || !row.spansMultipleTiers || row.representativeDrivingMiles === null) return null;
  const fee = feeForUnroundedMiles(row.representativeDrivingMiles, priorityMileagePolicy);
  if (fee.outcome === 'included') return travelCopy.priorityLikely;
  return travelCopy.priorityFee;
}
