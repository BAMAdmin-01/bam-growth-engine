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
  'We bring water, power & equipment',
];

/** Text badges only. IDA’s logo is not used. */
export function TrustStrip({ compact = false }: { compact?: boolean }) {
  return (
    <ul
      data-section="credibility"
      data-trust="badges"
      className={`flex flex-wrap gap-2 ${compact ? '' : 'mt-3'}`}
      aria-label="About BAM Mobile Detailing LLC"
    >
      {badges.map((badge) => (
        <li
          key={badge}
          className="inline-flex min-h-11 items-center rounded-full bg-paper px-4 text-sm font-semibold shadow-sm"
        >
          {badge}
        </li>
      ))}
    </ul>
  );
}
