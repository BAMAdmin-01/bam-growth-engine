import { assessTravel } from '@bam/booking-core/travel';
import { isPriorityMarketZip, travelConfig } from '@bam/db/catalog';

export interface ZipCheckResult {
  zip: string;
  supported: boolean;
  feeUsd: 0 | 35 | 50 | null;
  priority: boolean;
  message: string;
}

export function checkServiceZip(zip: string): ZipCheckResult {
  const assessment = assessTravel(zip, travelConfig);
  if (!assessment) {
    return {
      zip,
      supported: false,
      feeUsd: null,
      priority: false,
      message: 'Enter a 5-digit ZIP code.',
    };
  }
  const priority = isPriorityMarketZip(assessment.zip);
  if (assessment.pending || assessment.feeCents === null) {
    return {
      zip: assessment.zip,
      supported: false,
      feeUsd: null,
      priority,
      message:
        'This ZIP is outside instant online booking. Call or text (859) 710-1320 and we will confirm whether we can come to you.',
    };
  }
  const feeUsd = (assessment.feeCents / 100) as 0 | 35 | 50;
  const tier =
    feeUsd === 0
      ? priority
        ? 'Priority ZIP: travel is free within 30 miles.'
        : 'Travel is free within 25 miles.'
      : feeUsd === 35
        ? 'Travel fee: $35 for more than 25 miles and up to 35 miles.'
        : 'Travel fee: $50 for more than 35 miles and up to 45 miles.';
  return {
    zip: assessment.zip,
    supported: true,
    feeUsd,
    priority,
    message: `${tier} The fee is once for the visit.`,
  };
}
