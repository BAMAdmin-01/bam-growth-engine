import { describe, expect, it } from 'vitest';
import { generateWindows } from '@bam/booking-core/time';
import { schedule } from './catalog';

describe('shop arrival windows', () => {
  const now = new Date('2026-12-15T12:00:00.000Z');

  it('lets a 2-hour job start at 2:30 and keeps a 5-hour job off that slot', () => {
    const short = generateWindows(now, schedule, 120);
    const long = generateWindows(now, schedule, 300);
    expect(short.some((window) => window.date === '2026-12-17' && window.label.includes('2:30'))).toBe(
      true,
    );
    expect(long.some((window) => window.label.includes('2:30'))).toBe(false);
    expect(long.some((window) => window.date === '2026-12-17' && window.label.includes('11:00'))).toBe(
      true,
    );
  });

  it('keeps Saturday to the morning windows, Sunday closed, and holidays off', () => {
    const windows = generateWindows(now, schedule, 120);
    expect(windows.some((window) => window.date === '2026-12-16')).toBe(false);
    expect(windows.some((window) => window.date === '2026-12-19' && window.label.includes('7:30'))).toBe(
      true,
    );
    expect(windows.some((window) => window.date === '2026-12-19' && window.label.includes('2:30'))).toBe(
      false,
    );
    expect(windows.some((window) => window.date === '2026-12-20')).toBe(false);
    expect(windows.some((window) => window.date === '2026-12-25')).toBe(false);
    expect(schedule.leadTimeDays).toBe(2);
    expect(schedule.endOfDayMinute).toBe(16 * 60 + 30);
  });
});
