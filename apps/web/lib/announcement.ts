export interface AnnouncementConfig {
  enabled: boolean;
  message: string;
  href: string;
  startsOn: string | null;
  endsOn: string | null;
  seasonal: {
    message: string;
    href: string;
    startsOn: string;
    endsOn: string;
  } | null;
}

const hiddenPrefixes = ['/book', '/admin', '/gift-cards'];

export function civilDate(now: Date, timeZone = 'America/New_York'): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

function inside(day: string, start: string | null, end: string | null): boolean {
  if (start && day < start) return false;
  if (end && day > end) return false;
  return true;
}

export function announcementHidden(path: string): boolean {
  return hiddenPrefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

/** Evergreen message, or the seasonal line when today falls in its dates. */
export function announcementFor(
  config: AnnouncementConfig,
  now: Date,
  path: string,
): { message: string; href: string } | null {
  if (!config.enabled || announcementHidden(path)) return null;
  const today = civilDate(now);
  const seasonal = config.seasonal;
  if (
    seasonal &&
    seasonal.message &&
    inside(today, seasonal.startsOn, seasonal.endsOn)
  ) {
    return { message: seasonal.message, href: seasonal.href || config.href };
  }
  if (!config.message || !inside(today, config.startsOn, config.endsOn)) return null;
  return { message: config.message, href: config.href };
}
