import { assessTravel } from '@bam/booking-core/travel';
import { serviceAreaZips } from './service-area-zips';
import { isPriorityMarketZip, travelConfig, travelCopy } from './travel';

/**
 * Place names are the audited `community` field on each ZIP.
 * That field is the town or city already on the row. There is no neighborhood
 * map here. Unverified neighborhoods are left out rather than guessed.
 * Source: packages/db/src/service-area-zips.ts, verified 2026-12-12.
 */
export function serviceAreaPlaceNames(): string[] {
  return [...new Set(serviceAreaZips.map((row) => row.community))].sort((a, b) =>
    a.localeCompare(b),
  );
}

const manualReview = new Set([
  'manual_review_required',
  'special_use_no_residential_addresses_review',
]);

export interface ZipAreaWelcome {
  placeName: string | null;
  listed: boolean;
  manualReview: boolean;
  spansMultipleTiers: boolean;
  priority: boolean;
  /** Shown as the area name. Never a street address. */
  headline: string;
  requestQuote: boolean;
}

/** Names the area. An unlisted ZIP can still request a quote. */
export function zipAreaWelcome(zip: string): ZipAreaWelcome {
  const normalized = zip.trim();
  const row = serviceAreaZips.find((item) => item.zip === normalized);
  if (!row) {
    return {
      placeName: null,
      listed: false,
      manualReview: false,
      spansMultipleTiers: false,
      priority: false,
      headline: 'Outside the checked list',
      requestQuote: true,
    };
  }
  const needsReview = manualReview.has(row.verificationStatus) || row.preliminaryTier === null;
  const assessment = assessTravel(normalized, travelConfig);
  const priced =
    assessment?.reason === 'estimated' &&
    assessment.feeCents != null &&
    assessment.pending === false;
  const quote =
    !priced &&
    (needsReview ||
      assessment?.reason === 'custom_quote' ||
      assessment?.reason === 'manual_review' ||
      (row.spansMultipleTiers && row.townCenterDrivingMiles == null));
  return {
    placeName: row.community,
    listed: true,
    manualReview: needsReview || assessment?.reason === 'manual_review',
    spansMultipleTiers: row.spansMultipleTiers,
    priority: isPriorityMarketZip(normalized),
    headline: row.community,
    requestQuote: quote,
  };
}

/** Customer sentence. The fee comes from the ZIP, not from mapping the address. */
export function zipFeeSentence(zip: string): string {
  const assessment = assessTravel(zip.trim(), travelConfig);
  if (!assessment) return 'Enter a 5-digit ZIP code.';
  if (assessment.reason === 'unknown_zip' || assessment.reason === 'custom_quote') {
    return `${travelCopy.basedOnZip} ${travelCopy.custom}`;
  }
  if (assessment.reason === 'manual_review') {
    return `${travelCopy.basedOnZip} ${travelCopy.manualReview}`;
  }
  if (assessment.outcome === 'included' || assessment.feeCents === 0) {
    return `${travelCopy.basedOnZip} ${travelCopy.included}`;
  }
  if (assessment.feeCents === 3500) {
    return `${travelCopy.basedOnZip} Travel is $35 for this ZIP, once for the visit.`;
  }
  if (assessment.feeCents === 5000) {
    return `${travelCopy.basedOnZip} Travel is $50 for this ZIP, once for the visit.`;
  }
  return travelCopy.basedOnZip;
}

/** @deprecated Use zipFeeSentence. Kept so older imports still describe the ZIP fee. */
export function zipAreaFeeNote(zip: string): string {
  return zipFeeSentence(zip);
}
