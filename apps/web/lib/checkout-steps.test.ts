import { describe, expect, it } from 'vitest';
import { onlineBooking } from '@bam/db/catalog';
import { earliestDemoWindows, demoAvailabilityLabel, demoCrewCapacity } from './demo-availability';
import { checkoutSteps, activeCheckoutOrder } from './checkout-steps';
import { marketingEventNames } from './marketing-events';

describe('approved checkout', () => {
  it('puts contact before personalized pricing and address before the appointment', () => {
    expect(activeCheckoutOrder).toBe('approved');
    const ids = checkoutSteps().map((step) => step.id);
    expect(ids).toEqual([
      'vehicle',
      'contact',
      'service',
      'addons',
      'address',
      'time',
      'review',
    ]);
    expect(ids.indexOf('contact')).toBeLessThan(ids.indexOf('service'));
    expect(ids.indexOf('address')).toBeLessThan(ids.indexOf('time'));
    expect(onlineBooking.maxVehicles).toBe(2);
  });

  it('offers four demo windows and does not invent a crew count', () => {
    const days = [
      {
        date: '2026-12-16',
        windows: [
          { start: 'a', end: 'b', label: '8:00 AM', available: true, demo: true as const },
          { start: 'c', end: 'd', label: '11:00 AM', available: false, demo: true as const },
          { start: 'e', end: 'f', label: '3:00 PM', available: true, demo: true as const },
        ],
      },
      {
        date: '2026-12-17',
        windows: [
          { start: 'g', end: 'h', label: '8:00 AM', available: true, demo: true as const },
          { start: 'i', end: 'j', label: '11:00 AM', available: true, demo: true as const },
          { start: 'k', end: 'l', label: '3:00 PM', available: true, demo: true as const },
        ],
      },
    ];
    expect(earliestDemoWindows(days).map((window) => window.label)).toEqual([
      '8:00 AM',
      '3:00 PM',
      '8:00 AM',
      '11:00 AM',
    ]);
    expect(demoAvailabilityLabel).toMatch(/Nothing is written to Urable/i);
    expect(demoCrewCapacity.crews).toBe(1);
    expect(demoCrewCapacity.concurrentJobs).toBe(1);
  });

  it('names the twelve funnel events without contact fields', () => {
    const funnel = [
      'booking_started',
      'vehicle_identified',
      'contact_step_reached',
      'contact_submitted',
      'service_pricing_viewed',
      'service_selected',
      'addons_selected',
      'address_verified',
      'appointment_selected',
      'checkout_started',
      'deposit_succeeded',
      'booking_confirmed',
    ];
    for (const name of funnel) expect(marketingEventNames).toContain(name);
  });
});
