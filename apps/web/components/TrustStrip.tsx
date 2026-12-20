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
  if (plain) {
    return (
      <p
        data-section="credibility"
        data-trust="plain"
        className="max-w-3xl text-sm font-semibold leading-relaxed"
      >
        {homepageClaims.join(' · ')}
      </p>
    );
  }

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
