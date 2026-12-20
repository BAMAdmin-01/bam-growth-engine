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

const homepageClaims = [
  business.legalName,
  'Insured',
  'IDA-certified technicians',
  'Trained in-house',
  '500+ cars detailed',
  '100+ Google reviews',
  '24-hour satisfaction guarantee',
  'We bring water, power & equipment',
];

/** Text badges only. IDA’s logo is not used. */
export function TrustStrip({
  compact = false,
  plain = false,
}: {
  compact?: boolean;
  plain?: boolean;
}) {
  const items = plain ? homepageClaims : badges;
  return (
    <ul
      data-section="credibility"
      data-trust={plain ? 'plain' : 'badges'}
      className={
        plain
          ? 'flex flex-wrap items-center gap-x-5 gap-y-3'
          : `flex flex-wrap gap-2 ${compact ? '' : 'mt-3'}`
      }
      aria-label="About BAM Mobile Detailing LLC"
    >
      {items.map((badge) => (
        <li
          key={badge}
          className={
            plain
              ? 'flex items-center gap-2 text-sm font-semibold'
              : 'inline-flex min-h-11 items-center rounded-full bg-paper px-4 text-sm font-semibold shadow-sm'
          }
        >
          {plain ? (
            <span className="text-pine" aria-hidden="true">
              ✓
            </span>
          ) : null}
          {badge}
        </li>
      ))}
    </ul>
  );
}
