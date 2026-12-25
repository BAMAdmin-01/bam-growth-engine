import { describe, expect, it } from 'vitest';
import { schedule } from '@bam/db/catalog';
import {
  appointmentWhen,
  arrivalStartLabel,
  arrivalVarianceNote,
  arrivalWeek,
  weekdayAbbrev,
  sundayOnOrBefore,
  weekRangeLabel,
} from './arrival-week';

const now = new Date('2026-12-15T15:00:00.000Z');

describe('arrival week', () => {
  it('labels the Sunday-start range and keeps the previous week disabled at the current week', () => {
    expect(sundayOnOrBefore('2026-12-15', schedule.timeZone)).toBe('2026-12-13');
    expect(weekRangeLabel('2026-12-20')).toBe('Dec 20 to Dec 26');
    expect(sundayOnOrBefore('2026-12-15', schedule.timeZone) <= '2026-12-13').toBe(true);
  });

  it('makes open days selectable and greys Sunday, lead time, and blackouts', () => {
    const tiles = arrivalWeek({
      weekStart: '2026-12-13',
      now,
      timeZone: schedule.timeZone,
      leadTimeDays: schedule.leadTimeDays ?? 0,
      horizonDays: schedule.horizonDays,
      openWeekdays: schedule.openWeekdays,
      blackoutDates: schedule.blackoutDates ?? [],
      days: [
        { date: '2026-12-17', windows: [{ available: true }] },
        { date: '2026-12-18', windows: [{ available: false }] },
        { date: '2026-12-19', windows: [{ available: true }] },
      ],
    });
    expect(tiles.map((tile) => [tile.date, tile.selectable, tile.note])).toEqual([
      ['2026-12-13', false, 'Closed'],
      ['2026-12-14', false, null],
      ['2026-12-15', false, null],
      ['2026-12-16', false, null],
      ['2026-12-17', true, null],
      ['2026-12-18', false, 'Full'],
      ['2026-12-19', true, null],
    ]);
    const holiday = arrivalWeek({
      weekStart: '2026-12-20',
      now,
      timeZone: schedule.timeZone,
      leadTimeDays: 2,
      horizonDays: 21,
      openWeekdays: schedule.openWeekdays,
      blackoutDates: ['2026-12-25', '2026-12-26'],
      days: [{ date: '2026-12-21', windows: [{ available: true }] }],
    });
    expect(holiday.find((tile) => tile.date === '2026-12-20')?.note).toBe('Closed');
    expect(holiday.find((tile) => tile.date === '2026-12-25')?.note).toBe('Closed');
    expect(holiday.find((tile) => tile.date === '2026-12-21')?.selectable).toBe(true);
  });

  it('formats the arrival start, not the whole window', () => {
    expect(arrivalStartLabel('2026-12-17T12:30:00.000Z', schedule.timeZone)).toBe('7:30 am');
    expect(arrivalStartLabel('2026-12-17T20:00:00.000Z', schedule.timeZone)).toBe('3:00 pm');
    expect(appointmentWhen('2026-12-17T12:30:00.000Z', schedule.timeZone)).toBe(
      'Thu, Dec 17 · 7:30 am',
    );
    expect(appointmentWhen('2026-12-17T12:30:00.000Z', schedule.timeZone)).not.toMatch(/–|finish/i);
    expect(arrivalVarianceNote).toBe(
      "Arrival times may vary slightly. We'll arrive as close to your selected time as possible.",
    );
  });

  it('labels calendar days Monday through Sunday', () => {
    expect(weekdayAbbrev('2026-12-14', schedule.timeZone)).toBe('MON');
    expect(weekdayAbbrev('2026-12-19', schedule.timeZone)).toBe('SAT');
    expect(weekdayAbbrev('2026-12-20', schedule.timeZone)).toBe('SUN');
  });
});
