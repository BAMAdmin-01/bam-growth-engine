import { describe, expect, it } from 'vitest';
import {
  clickIdsFromSearch,
  decodeAttributionCookie,
  encodeAttributionCookie,
  fbcFromFbclid,
  isDirectVisit,
  mergeAttribution,
  type ClickIds,
} from './attribution';

const hosts = ['localhost', 'bamdetailingllc.com'];

function touch(overrides: Partial<ClickIds>): ClickIds {
  return {
    landingUrl: 'https://example.test/',
    referrer: null,
    utmSource: null,
    utmMedium: null,
    utmCampaign: null,
    utmTerm: null,
    utmContent: null,
    gclid: null,
    gbraid: null,
    wbraid: null,
    fbclid: null,
    msclkid: null,
    ...overrides,
  };
}

describe('attribution', () => {
  it('keeps the first touch and moves last touch only for a new campaign', () => {
    const first = touch({ gclid: 'abc', landingUrl: 'https://staging.test/?gclid=abc' });
    const state = mergeAttribution(null, first, 'anon-1', hosts);
    const internal = mergeAttribution(
      state,
      touch({ referrer: 'https://localhost/services', landingUrl: 'https://localhost/book' }),
      'anon-1',
      hosts,
    );
    expect(internal.first.gclid).toBe('abc');
    expect(internal.last.gclid).toBe('abc');

    const later = mergeAttribution(
      internal,
      touch({ fbclid: 'fb-9', landingUrl: 'https://staging.test/?fbclid=fb-9' }),
      'anon-1',
      hosts,
    );
    expect(later.first.gclid).toBe('abc');
    expect(later.last.fbclid).toBe('fb-9');
    expect(later.last.gclid).toBeNull();
  });

  it('reads campaign params and strips contact details from the stored URL', () => {
    const click = clickIdsFromSearch({
      pageUrl: 'https://staging.test/book?gclid=g1&utm_source=google&email=person@example.com',
      referrer: 'https://www.google.com/',
    });
    expect(click.gclid).toBe('g1');
    expect(click.utmSource).toBe('google');
    expect(click.landingUrl).not.toContain('person@example.com');
    expect(isDirectVisit(click, hosts)).toBe(false);
  });

  it('round-trips the cookie and builds an fbc value', () => {
    const state = mergeAttribution(null, touch({ msclkid: 'ms' }), 'anon-2', hosts);
    const decoded = decodeAttributionCookie(encodeAttributionCookie(state));
    expect(decoded?.anonId).toBe('anon-2');
    expect(decoded?.first.msclkid).toBe('ms');
    expect(fbcFromFbclid('click', 1_700_000_000_000)).toBe('fb.1.1700000000000.click');
  });
});
