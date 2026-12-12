import type { TravelConfig, TravelZone, ZipZoneMapping } from '@bam/booking-core/travel';

/**
 * Mileage bands Bailey set on 2026-12-12.
 * Fees are once per visit. Zone 4 and any ZIP not in the table need a review.
 * Do not treat a missing ZIP as Zone 1.
 */
export const travelZones: TravelZone[] = [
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

/**
 * Bailey is sending the ZIP list. Until a row exists here, that ZIP is review_required.
 * Admin can replace this array without changing the fee function.
 */
export const zipZoneMappings: ZipZoneMapping[] = [];

export const travelConfig: TravelConfig = {
  zones: travelZones,
  mappings: zipZoneMappings,
};

/**
 * Internal yardstick for driving miles. Not a published street address.
 * Do not render `street` on a page, in the footer, or in JSON-LD.
 */
export const travelReference = {
  street: 'Hays Boulevard',
  city: 'Lexington',
  region: 'KY',
  internalOnly: true,
} as const;

export const travelCopy = {
  preliminary:
    'ZIP classifications are a preliminary estimate. Actual driving mileage determines the final travel fee.',
  included: 'Zone 1. Preliminary travel fee $0, once for this visit.',
  custom:
    'This distance needs a custom quote. We will confirm the travel fee. It is charged once for the visit, not per vehicle.',
  review:
    'This ZIP is not on the preliminary list. It does not qualify for free travel, and it is not turned away. We will confirm the travel fee.',
} as const;
