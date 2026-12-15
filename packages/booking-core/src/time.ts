import { sunsetLocalMinute } from './sunset';

export { sunsetAfterThresholdSpan, sunsetLocalMinute } from './sunset';

export const BUSINESS_TIME_ZONE = 'America/New_York';

export interface ArrivalWindowTemplate {
  id: string;
  label: string;
  startMinute: number;
  /** End of the arrival window shown to the customer, not the job length. */
  endMinute: number;
  /** When set, the window is offered only on these weekdays. */
  weekdays?: number[];
}

export interface DaylightLastSlot {
  latitude: number;
  longitude: number;
  /** Local minute of day. Sunset after this uses `afterThreshold`. */
  sunsetThresholdMinute: number;
  /** Weekday slot when sunset is after the threshold. */
  afterThreshold: ArrivalWindowTemplate;
  /** Weekday slot when sunset is at or before the threshold. */
  atOrBeforeThreshold: ArrivalWindowTemplate;
}

export interface Schedule {
  timeZone: string;
  /** 0 = Sunday … 6 = Saturday, in the business time zone. */
  openWeekdays: number[];
  /** Morning slots. The last weekday slot is chosen per date from `daylightLastSlot`. */
  windows: ArrivalWindowTemplate[];
  /** How many calendar days ahead to offer, including today. */
  horizonDays: number;
  /** First bookable day is this many calendar days after today. */
  leadTimeDays?: number;
  /** Used only when a date has no daylight last slot. */
  endOfDayMinute?: number;
  /** YYYY-MM-DD dates with no appointments. */
  blackoutDates?: string[];
  daylightLastSlot?: DaylightLastSlot;
}

export interface OfferedWindow {
  date: string;
  label: string;
  start: string;
  end: string;
  weekday: number;
}

const WEEKDAY: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function zoneOffsetMs(instant: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(instant);
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== 'literal') map[part.type] = part.value;
  }
  const hour = map.hour === '24' ? '0' : map.hour;
  const asUtc = Date.UTC(
    Number(map.year),
    Number(map.month) - 1,
    Number(map.day),
    Number(hour),
    Number(map.minute),
    Number(map.second),
  );
  return asUtc - instant.getTime();
}

export function zonedPartsToUtc(input: {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  timeZone: string;
}): Date {
  const utcGuess = new Date(
    Date.UTC(input.year, input.month - 1, input.day, input.hour, input.minute, 0),
  );
  const first = new Date(utcGuess.getTime() - zoneOffsetMs(utcGuess, input.timeZone));
  return new Date(utcGuess.getTime() - zoneOffsetMs(first, input.timeZone));
}

export function formatCivilDate(instant: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(instant);
}

export function addCivilDays(date: string, days: number): string {
  const [year, month, day] = date.split('-').map(Number);
  if (!year || !month || !day) throw new Error('bad date');
  const next = new Date(Date.UTC(year, month - 1, day + days));
  return next.toISOString().slice(0, 10);
}

export function weekdayOfCivilDate(date: string, timeZone: string): number {
  const [year, month, day] = date.split('-').map(Number);
  if (!year || !month || !day) throw new Error('bad date');
  const noon = zonedPartsToUtc({ year, month, day, hour: 12, minute: 0, timeZone });
  const name = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'short' }).format(noon);
  const weekday = WEEKDAY[name];
  if (weekday === undefined) throw new Error(`unknown weekday ${name}`);
  return weekday;
}

export function civilDateAtMinutes(date: string, minutes: number, timeZone: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  if (!year || !month || !day) throw new Error('bad date');
  return zonedPartsToUtc({
    year,
    month,
    day,
    hour: Math.floor(minutes / 60),
    minute: minutes % 60,
    timeZone,
  });
}

export function lastWeekdaySlot(
  date: string,
  rule: DaylightLastSlot,
  timeZone: string,
): ArrivalWindowTemplate {
  const sunset = sunsetLocalMinute(date, rule.latitude, rule.longitude, timeZone);
  return sunset > rule.sunsetThresholdMinute ? rule.afterThreshold : rule.atOrBeforeThreshold;
}

export function generateWindows(
  now: Date,
  schedule: Schedule,
  durationMinutes?: number,
): OfferedWindow[] {
  const startDate = formatCivilDate(now, schedule.timeZone);
  const lead = schedule.leadTimeDays ?? 0;
  const blackouts = new Set(schedule.blackoutDates ?? []);
  const offered: OfferedWindow[] = [];
  for (let offset = 0; offset < schedule.horizonDays; offset += 1) {
    if (offset < lead) continue;
    const date = addCivilDays(startDate, offset);
    if (blackouts.has(date)) continue;
    const weekday = weekdayOfCivilDate(date, schedule.timeZone);
    if (!schedule.openWeekdays.includes(weekday)) continue;
    const last = schedule.daylightLastSlot
      ? lastWeekdaySlot(date, schedule.daylightLastSlot, schedule.timeZone)
      : null;
    const lastApplies = Boolean(last && (!last.weekdays || last.weekdays.includes(weekday)));
    const dayWindows = lastApplies && last ? [...schedule.windows, last] : schedule.windows;
    const cutoff = lastApplies && last ? last.endMinute : (schedule.endOfDayMinute ?? 24 * 60);
    for (const window of dayWindows) {
      if (window.weekdays && !window.weekdays.includes(weekday)) continue;
      const work = durationMinutes ?? window.endMinute - window.startMinute;
      if (window.startMinute + work > cutoff) continue;
      const start = civilDateAtMinutes(date, window.startMinute, schedule.timeZone);
      const endMinute =
        durationMinutes == null ? window.endMinute : window.startMinute + durationMinutes;
      const end = civilDateAtMinutes(date, endMinute, schedule.timeZone);
      if (start.getTime() <= now.getTime()) continue;
      offered.push({
        date,
        label: window.label,
        start: start.toISOString(),
        end: end.toISOString(),
        weekday,
      });
    }
  }
  return offered;
}

/** Arrival windows for the calendar. A window the job cannot finish stays visible with fits false. */
export function visitWindows(
  now: Date,
  schedule: Schedule,
  durationMinutes?: number,
): Array<OfferedWindow & { fits: boolean }> {
  const fitting = generateWindows(now, schedule, durationMinutes);
  const byStart = new Map(fitting.map((window) => [window.start, window]));
  const display = durationMinutes == null ? fitting : generateWindows(now, schedule);
  return display.map((window) => {
    const sized = byStart.get(window.start);
    return { ...(sized ?? window), fits: Boolean(sized) };
  });
}

export function formatWindowLabel(startIso: string, endIso: string, timeZone: string): string {
  const start = new Date(startIso);
  const end = new Date(endIso);
  const day = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(start);
  const time = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
  });
  return `${day}, ${time.format(start)}–${time.format(end)} ET`;
}

export function rangesOverlap(
  a: { start: string; end: string },
  b: { start: string; end: string },
): boolean {
  return (
    new Date(a.start).getTime() < new Date(b.end).getTime() &&
    new Date(b.start).getTime() < new Date(a.end).getTime()
  );
}
