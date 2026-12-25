import { addCivilDays, formatCivilDate, weekdayOfCivilDate } from '@bam/booking-core/time';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

/** Three-letter weekday for the calendar, Monday-first labels are built by the view. */
export function weekdayAbbrev(date: string, timeZone: string): string {
  return (WEEKDAYS[weekdayOfCivilDate(date, timeZone)] ?? 'Sun').toUpperCase();
}

export type ArrivalDayNote = 'Closed' | 'Full' | null;

export interface ArrivalDayTile {
  date: string;
  weekday: (typeof WEEKDAYS)[number];
  day: number;
  selectable: boolean;
  note: ArrivalDayNote;
}

export function sundayOnOrBefore(date: string, timeZone: string): string {
  return addCivilDays(date, -weekdayOfCivilDate(date, timeZone));
}

/** Monday of the week that contains this civil date. */
export function mondayOnOrBefore(date: string, timeZone: string): string {
  const weekday = weekdayOfCivilDate(date, timeZone);
  const back = weekday === 0 ? 6 : weekday - 1;
  return addCivilDays(date, -back);
}

export type DayAvailability = 'open' | 'full' | 'closed';

export function classifyArrivalDay(input: {
  date: string;
  now: Date;
  timeZone: string;
  leadTimeDays: number;
  horizonDays: number;
  openWeekdays: readonly number[];
  blackoutDates: readonly string[];
  days: ReadonlyArray<{ date: string; windows: ReadonlyArray<{ available: boolean }> }>;
}): DayAvailability {
  const today = formatCivilDate(input.now, input.timeZone);
  const firstBookable = addCivilDays(today, input.leadTimeDays);
  const last = addCivilDays(today, input.horizonDays - 1);
  const weekday = weekdayOfCivilDate(input.date, input.timeZone);
  if (input.date > last) return 'closed';
  if (
    !input.openWeekdays.includes(weekday) ||
    input.blackoutDates.includes(input.date) ||
    input.date < firstBookable
  ) {
    return 'full';
  }
  const match = input.days.find((item) => item.date === input.date);
  const open = match?.windows.some((window) => window.available) === true;
  return open ? 'open' : 'full';
}

/** "Dec 20 to Dec 26" */
export function weekRangeLabel(weekStart: string): string {
  const end = addCivilDays(weekStart, 6);
  const format = (date: string) => {
    const [year, month, day] = date.split('-').map(Number);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(year ?? 2026, (month ?? 1) - 1, day ?? 1, 12)));
  };
  return `${format(weekStart)} to ${format(end)}`;
}

export function arrivalStartLabel(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
  })
    .format(new Date(iso))
    .replace(' AM', ' am')
    .replace(' PM', ' pm');
}

export const arrivalVarianceNote =
  "Arrival times may vary slightly. We'll arrive as close to your selected time as possible.";

/** Date and start time only. The stored window end stays off the customer screen. */
export function appointmentWhen(iso: string, timeZone: string): string {
  const day = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(new Date(iso));
  return `${day} · ${arrivalStartLabel(iso, timeZone)}`;
}

/**
 * One Sunday–Saturday row. Past and lead-time days are not tappable.
 * Sunday and blackout dates say Closed. A bookable day with no open window says Full.
 */
export function arrivalWeek(input: {
  weekStart: string;
  now: Date;
  timeZone: string;
  leadTimeDays: number;
  horizonDays: number;
  openWeekdays: readonly number[];
  blackoutDates: readonly string[];
  days: ReadonlyArray<{ date: string; windows: ReadonlyArray<{ available: boolean }> }>;
}): ArrivalDayTile[] {
  const today = formatCivilDate(input.now, input.timeZone);
  const firstBookable = addCivilDays(today, input.leadTimeDays);
  const last = addCivilDays(today, input.horizonDays - 1);
  const blackouts = new Set(input.blackoutDates);
  const open = new Set(input.openWeekdays);
  return Array.from({ length: 7 }, (_, index) => {
    const date = addCivilDays(input.weekStart, index);
    const weekdayIndex = weekdayOfCivilDate(date, input.timeZone);
    const weekday = WEEKDAYS[weekdayIndex] ?? 'Sun';
    const day = Number(date.slice(8, 10));
    const base = { date, weekday, day };
    if (!open.has(weekdayIndex) || blackouts.has(date)) {
      return { ...base, selectable: false, note: 'Closed' as const };
    }
    if (date < today || date < firstBookable || date > last) {
      return { ...base, selectable: false, note: null };
    }
    const match = input.days.find((item) => item.date === date);
    const hasOpen = match?.windows.some((window) => window.available) === true;
    if (!hasOpen) return { ...base, selectable: false, note: 'Full' as const };
    return { ...base, selectable: true, note: null };
  });
}
