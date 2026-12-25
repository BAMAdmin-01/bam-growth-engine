import { describe, expect, it } from 'vitest';
import {
  attributionFromCta,
  ctaClickPayload,
  isBookingDestination,
} from './cta-analytics';

describe('cta analytics payloads', () => {
  it('builds a cta_click payload without treating the click as a booking start', () => {
    const payload = ctaClickPayload({
      sectionId: 'hero',
      ctaText: 'Book Now',
      ctaType: 'primary',
      destination: '/book',
    });
    expect(payload).toEqual({
      event: 'cta_click',
      section_id: 'hero',
      cta_text: 'Book Now',
      cta_type: 'primary',
      destination: '/book',
    });
    expect(payload.event).not.toBe('booking_start');
    expect(isBookingDestination(payload.destination)).toBe(true);
    expect(attributionFromCta(payload)).toEqual({
      source_section_id: 'hero',
      source_cta_text: 'Book Now',
      source_cta_type: 'primary',
      source_destination: '/book',
    });
  });
});
