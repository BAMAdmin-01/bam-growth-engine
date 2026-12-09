import { business } from '@bam/db/catalog';
import { googleReviewCountPhrase } from '@bam/db/reviews';

const badges = [
  business.legalName,
  'Insured',
  'IDA-certified technicians',
  'Trained in-house',
  '500+ cars detailed',
  googleReviewCountPhrase(),
  '24-hour satisfaction guarantee',
];

/** Text badges only. IDA’s logo is not used. */
export function TrustStrip({ compact = false }: { compact?: boolean }) {
  return (
    <ul
      data-section="credibility"
      className={`flex flex-wrap gap-2 ${compact ? '' : 'mt-3'}`}
      aria-label="About BAM Mobile Detailing LLC"
    >
      {badges.map((badge) => (
        <li key={badge} className="flex items-center gap-2 text-sm font-semibold text-ink">
          <span className="h-2 w-2 shrink-0 bg-clay" aria-hidden="true" />
          {badge}
        </li>
      ))}
    </ul>
  );
}
