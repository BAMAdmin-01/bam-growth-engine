import { describe, expect, it } from 'vitest';
import {
  BUSINESS_TIME_ZONE,
  addCivilDays,
  formatWindowLabel,
  generateWindows,
  visitWindows,
  rangesOverlap,
  weekdayOfCivilDate,
  zonedPartsToUtc,
  type Schedule,
} from './time';

const schedule: Schedule = {
  timeZone: BUSINESS_TIME_ZONE,
  openWeekdays: [1, 2, 3, 4, 5, 6],
  horizonDays: 7,
  windows: [
    { id: 'morning', label: '8:00–10:00 AM', startMinute: 8 * 60, endMinute: 10 * 60 },
    { id: 'late', label: '3:00–5:00 PM', startMinute: 15 * 60, endMinute: 17 * 60 },
  ],
};

describe('time', () => {
  it('converts Eastern winter and summer wall times to UTC', () => {
    const winter = zonedPartsToUtc({
      year: 2026,
      month: 12,
      day: 9,
      hour: 8,
      minute: 0,
      timeZone: BUSINESS_TIME_ZONE,
    });
    expect(winter.toISOString()).toBe('2026-12-09T13:00:00.000Z');

    const summer = zonedPartsToUtc({
      year: 2026,
      month: 7,
      day: 15,
      hour: 8,
      minute: 0,
      timeZone: BUSINESS_TIME_ZONE,
    });
    expect(summer.toISOString()).toBe('2026-07-15T12:00:00.000Z');
  });

  it('skips Sunday and windows that already started', () => {
    const now = new Date('2026-12-08T14:00:00.000Z');
    const windows = generateWindows(now, schedule);
    const dates = new Set(windows.map((window) => window.date));
    expect(dates.has('2026-12-13')).toBe(false);
    expect(weekdayOfCivilDate('2026-12-13', BUSINESS_TIME_ZONE)).toBe(0);
    expect(windows.some((window) => window.start === '2026-12-08T13:00:00.000Z')).toBe(false);
    expect(
      windows.some((window) => window.date === '2026-12-08' && window.label.includes('3:00')),
    ).toBe(true);
  });

  it('keeps a window that runs past the cutoff, marked so it is not offered', () => {
    const now = new Date('2026-12-15T15:00:00.000Z');
    const limited: Schedule = {
      ...schedule,
      endOfDayMinute: 16 * 60 + 30,
      horizonDays: 4,
      leadTimeDays: 2,
      windows: [
        { id: 'morning', label: '8:00–10:00 AM', startMinute: 8 * 60, endMinute: 10 * 60 },
        { id: 'late', label: '3:00–4:30 PM', startMinute: 15 * 60, endMinute: 16 * 60 + 30 },
      ],
    };
    const windows = visitWindows(now, limited, 180);
    const thursday = windows.filter((window) => window.date === '2026-12-17');
    expect(thursday.map((window) => window.fits)).toEqual([true, false]);
    expect(generateWindows(now, limited, 180).some((window) => window.label.includes('3:00'))).toBe(
      false,
    );
  });

  it('adds civil days and formats a window in Eastern time', () => {
    expect(addCivilDays('2026-12-31', 1)).toBe('2027-01-01');
    const label = formatWindowLabel(
      '2026-12-09T13:00:00.000Z',
      '2026-12-09T15:00:00.000Z',
      BUSINESS_TIME_ZONE,
    );
    expect(label).toContain('Dec 9');
    expect(label).toContain('8:00 AM');
    expect(label).toContain('10:00 AM');
    expect(label).toContain('ET');
  });

  it('treats ranges as half-open', () => {
    expect(
      rangesOverlap(
        { start: '2026-12-09T13:00:00.000Z', end: '2026-12-09T15:00:00.000Z' },
        { start: '2026-12-09T15:00:00.000Z', end: '2026-12-09T17:00:00.000Z' },
      ),
    ).toBe(false);
    expect(
      rangesOverlap(
        { start: '2026-12-09T13:00:00.000Z', end: '2026-12-09T15:00:00.000Z' },
        { start: '2026-12-09T14:00:00.000Z', end: '2026-12-09T16:00:00.000Z' },
      ),
    ).toBe(true);
  });
});
