import { describe, expect, it } from 'vitest';
import { analyticsMaySend, marketingPayload, sanitizeEventProperties } from './marketing-events';

describe('marketing events', () => {
  it('refuses to send unless production and the analytics flag are both on', () => {
    expect(analyticsMaySend({ analyticsEnabled: true, production: false })).toBe(false);
    expect(analyticsMaySend({ analyticsEnabled: false, production: true })).toBe(false);
    expect(analyticsMaySend({ analyticsEnabled: true, production: true })).toBe(true);
  });

  it('strips contact, access notes, and card fields', () => {
    const clean = sanitizeEventProperties({
      service: 'essentials',
      email: 'person@example.com',
      phone: '8595550100',
      accessInstructions: 'gate 12',
      card: '4242',
      note: 'call me at 859-555-0100',
    });
    expect(clean.service).toBe('essentials');
    expect(clean).not.toHaveProperty('email');
    expect(clean).not.toHaveProperty('phone');
    expect(clean).not.toHaveProperty('accessInstructions');
    expect(JSON.stringify(clean)).not.toContain('person@');
    expect(JSON.stringify(clean)).not.toContain('859');
  });

  it('keeps an event id and campaign fields', () => {
    const payload = marketingPayload({
      name: 'booking_started',
      eventId: 'evt-1',
      page: '/book',
      utm: {
        utm_source: 'google',
        utm_medium: 'cpc',
        utm_campaign: 'lexington',
        utm_content: null,
      },
    });
    expect(payload.name).toBe('booking_started');
    expect(payload.event_id).toBe('evt-1');
    expect(payload.utm_source).toBe('google');
  });
});
