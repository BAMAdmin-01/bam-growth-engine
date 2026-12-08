import { announcement } from '@bam/db/catalog';

/** Off until `announcement.enabled` is true. Not for discounts. */
export function AnnouncementBar() {
  if (!announcement.enabled || !announcement.text) return null;
  const body = (
    <p className="bg-clay px-4 py-2 text-center text-sm font-semibold text-paper">
      {announcement.text}
    </p>
  );
  if (!announcement.href) return body;
  return (
    <a className="block" href={announcement.href}>
      {body}
    </a>
  );
}
