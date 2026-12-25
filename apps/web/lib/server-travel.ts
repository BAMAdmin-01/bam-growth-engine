import { assessTravel } from '@bam/booking-core/travel';
import { travelConfig, zipFeeSentence } from '@bam/db/catalog';

/**
 * ZIP-center fee. No geocoding and no road route.
 * The routing module stays in the repo and is not called from checkout.
 * Decision: 2026-12-15.
 */
export function validateTravelFee(zip: string) {
  const assessment = assessTravel(zip, travelConfig);
  const travelFeeCents = assessment?.feeCents ?? null;
  const pending = !assessment || assessment.pending || travelFeeCents === null;
  return {
    verificationStatus: pending ? ('manual_review_required' as const) : ('verified' as const),
    overrideApplied: false,
    travelFeeUsd: travelFeeCents === null ? null : travelFeeCents / 100,
    travelFeeCents,
    drivingMiles: null,
    feeChange: 'same' as const,
    zoneId: assessment?.zoneId ?? null,
    zoneName: assessment?.zoneName ?? null,
    message: assessment ? zipFeeSentence(assessment.zip) : 'Enter a 5-digit ZIP code.',
  };
}
