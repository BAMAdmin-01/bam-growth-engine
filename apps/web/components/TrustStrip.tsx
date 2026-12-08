import { business } from '@bam/db/catalog';
import { googleReviewCountPhrase } from '@bam/db/reviews';

const badges = [
  business.legalName,
  'Insured',
  'IDA-certified technicians',
  'Trained in-house',
  '500+ cars detailed',
  googleReviewCountPhrase(),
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
        <li
          key={badge}
          className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink"
        >
          {badge}
        </li>
      ))}
    </ul>
  );
}
