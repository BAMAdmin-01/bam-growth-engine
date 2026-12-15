import { describe, expect, it } from 'vitest';
import { BookingEngine, MemoryStore } from '@bam/booking-core';
import {
  civilDateAtMinutes,
  generateWindows,
  lastWeekdaySlot,
  sunsetAfterThresholdSpan,
  sunsetLocalMinute,
} from '@bam/booking-core/time';
import { CREW_ID, schedule, services } from './catalog';

describe('shop arrival windows', () => {
  const now = new Date('2026-12-15T12:00:00.000Z');
  const rule = schedule.daylightLastSlot!;

  it('lets a 2-hour job start at 2:30 in winter and keeps a 5-hour job off that slot', () => {
    const short = generateWindows(now, schedule, 120);
    const long = generateWindows(now, schedule, 300);
    expect(
      short.some((window) => window.date === '2026-12-17' && window.label.includes('2:30')),
    ).toBe(true);
    expect(short.some((window) => window.label.includes('3:00'))).toBe(false);
    expect(long.some((window) => window.label.includes('2:30'))).toBe(false);
    expect(
      long.some((window) => window.date === '2026-12-17' && window.label.includes('11:00')),
    ).toBe(true);
  });

  it('keeps Saturday to the morning windows, Sunday closed, and holidays off', () => {
    const windows = generateWindows(now, schedule, 120);
    expect(windows.some((window) => window.date === '2026-12-16')).toBe(false);
    expect(
      windows.some((window) => window.date === '2026-12-19' && window.label.includes('7:30')),
    ).toBe(true);
    expect(
      windows.some((window) => window.date === '2026-12-19' && window.label.includes('2:30')),
    ).toBe(false);
    expect(
      windows.some((window) => window.date === '2026-12-19' && window.label.includes('3:00')),
    ).toBe(false);
    expect(windows.some((window) => window.date === '2026-12-20')).toBe(false);
    expect(windows.some((window) => window.date === '2026-12-25')).toBe(false);
    expect(schedule.leadTimeDays).toBe(2);
    expect(schedule.endOfDayMinute).toBe(16 * 60 + 30);
    expect(rule.sunsetThresholdMinute).toBe(19 * 60);
    expect(rule.afterThreshold).toMatchObject({
      label: 'Arrive 3:00–5:00 PM',
      startMinute: 15 * 60,
      endMinute: 17 * 60,
    });
    expect(rule.atOrBeforeThreshold).toMatchObject({
      label: 'Arrive 2:30–4:30 PM',
      startMinute: 14 * 60 + 30,
      endMinute: 16 * 60 + 30,
    });
    expect(rule.latitude).toBeCloseTo(38.040278, 5);
    expect(rule.longitude).toBeCloseTo(-84.503056, 5);
  });

  it('switches the last weekday slot when Lexington sunset is after 7:00 PM', () => {
    const summer = new Date('2027-06-15T16:00:00.000Z');
    const short = generateWindows(summer, schedule, 120);
    const long = generateWindows(summer, schedule, 300);
    expect(
      short.some((window) => window.date === '2027-06-17' && window.label.includes('3:00')),
    ).toBe(true);
    expect(short.some((window) => window.label.includes('2:30'))).toBe(false);
    expect(long.some((window) => window.label.includes('3:00'))).toBe(false);
    expect(
      long.some((window) => window.date === '2027-06-17' && window.label.includes('11:00')),
    ).toBe(true);
    expect(
      short.some(
        (window) =>
          window.date === '2027-06-19' &&
          (window.label.includes('3:00') || window.label.includes('2:30')),
      ),
    ).toBe(false);
    expect(short.some((window) => window.date === '2027-06-20')).toBe(false);
  });

  it('keeps local sunset across the 2027 daylight-saving changes and the 7:00 PM threshold', () => {
    expect(sunsetLocalMinute('2027-03-13', rule.latitude, rule.longitude, schedule.timeZone)).toBe(
      18 * 60 + 43,
    );
    expect(sunsetLocalMinute('2027-03-14', rule.latitude, rule.longitude, schedule.timeZone)).toBe(
      19 * 60 + 44,
    );
    expect(lastWeekdaySlot('2027-03-12', rule, schedule.timeZone).startMinute).toBe(14 * 60 + 30);
    expect(lastWeekdaySlot('2027-03-15', rule, schedule.timeZone).startMinute).toBe(15 * 60);
    expect(sunsetLocalMinute('2027-11-06', rule.latitude, rule.longitude, schedule.timeZone)).toBe(
      18 * 60 + 35,
    );
    expect(sunsetLocalMinute('2027-11-07', rule.latitude, rule.longitude, schedule.timeZone)).toBe(
      17 * 60 + 34,
    );
    expect(lastWeekdaySlot('2027-11-06', rule, schedule.timeZone).label).toContain('2:30');
    expect(lastWeekdaySlot('2027-11-07', rule, schedule.timeZone).label).toContain('2:30');
    expect(
      sunsetAfterThresholdSpan(
        2027,
        rule.latitude,
        rule.longitude,
        schedule.timeZone,
        rule.sunsetThresholdMinute,
      ),
    ).toEqual({ starts: '2027-03-14', ends: '2027-10-16' });

    const spring = new Date('2027-03-10T16:00:00.000Z');
    const offered = generateWindows(spring, schedule, 120);
    expect(
      offered.some((window) => window.date === '2027-03-12' && window.label.includes('2:30')),
    ).toBe(true);
    expect(
      offered.some((window) => window.date === '2027-03-15' && window.label.includes('3:00')),
    ).toBe(true);
    const fall = new Date('2027-10-13T16:00:00.000Z');
    const autumn = generateWindows(fall, schedule, 120);
    expect(
      autumn.some((window) => window.date === '2027-10-15' && window.label.includes('3:00')),
    ).toBe(true);
    expect(
      autumn.some((window) => window.date === '2027-10-18' && window.label.includes('2:30')),
    ).toBe(true);
  });

  it('rejects a 2:30 hold once the 3:00 slot is the one offered', async () => {
    const interior = services.find((service) => service.slug === 'interior');
    expect(interior?.bookable).toBe(true);
    const booking = new BookingEngine({
      store: new MemoryStore(),
      services,
      areas: [{ zip: '40502', city: 'Lexington', confirmed: false }],
      schedule,
      crewId: CREW_ID,
      depositBasisPoints: null,
      displayDepositBasisPoints: 2500,
      multiVehicleDiscountBasisPoints: 1000,
      production: false,
      allowPlaceholderCheckout: true,
      tokenSecret: 'test-only',
    });
    const summer = new Date('2027-06-15T16:00:00.000Z');
    const offered = generateWindows(summer, schedule, 120).find(
      (window) => window.date === '2027-06-17' && window.label.includes('3:00'),
    );
    expect(offered).toBeTruthy();
    const accepted = await booking.createHold({
      sessionId: 'session',
      zip: '40502',
      serviceId: interior!.id,
      sizeClassId: 'car',
      addonIds: [],
      start: offered!.start,
      end: offered!.end,
      now: summer,
      durationMinutes: 120,
    });
    expect(accepted.ok).toBe(true);
    const early = civilDateAtMinutes('2027-06-17', 14 * 60 + 30, schedule.timeZone);
    const earlyEnd = civilDateAtMinutes('2027-06-17', 16 * 60 + 30, schedule.timeZone);
    const rejected = await booking.createHold({
      sessionId: 'session',
      zip: '40502',
      serviceId: interior!.id,
      sizeClassId: 'car',
      addonIds: [],
      start: early.toISOString(),
      end: earlyEnd.toISOString(),
      now: summer,
      durationMinutes: 120,
    });
    expect(rejected.ok).toBe(false);
    if (!rejected.ok) expect(rejected.error).toBe('window_not_offered');
  });
});
