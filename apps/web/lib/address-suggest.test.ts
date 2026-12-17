import { describe, expect, it } from 'vitest';
import {
  ADDRESS_BIAS,
  addressSuggestProvider,
  parsePhotonFeatures,
  suggestAddresses,
} from './address-suggest';

describe('address suggestions', () => {
  it('stays off unless a provider is chosen, and never runs in production', () => {
    expect(addressSuggestProvider({})).toBe('none');
    expect(addressSuggestProvider({ ADDRESS_SUGGEST_PROVIDER: 'demo' })).toBe('demo');
    expect(addressSuggestProvider({ PRODUCTION: 'true', ADDRESS_SUGGEST_PROVIDER: 'mapbox' })).toBe(
      'none',
    );
  });

  it('reads a Photon feature into street, city, state, and ZIP', () => {
    const suggestions = parsePhotonFeatures({
      features: [
        {
          properties: {
            osm_id: 1,
            housenumber: '100',
            street: 'East Main Street',
            city: 'Lexington',
            state: 'Kentucky',
            postcode: '40507',
            countrycode: 'US',
          },
        },
        {
          properties: {
            housenumber: '1',
            street: 'Queen Street',
            city: 'Toronto',
            state: 'Ontario',
            postcode: 'M5H',
            countrycode: 'CA',
          },
        },
      ],
    });
    expect(suggestions).toEqual([
      {
        id: '1',
        label: '100 East Main Street, Lexington, Kentucky 40507',
        street: '100 East Main Street',
        city: 'Lexington',
        region: 'Kentucky',
        postalCode: '40507',
      },
    ]);
  });

  it('does not call a provider when the flag is none, the query is short, or the paid key is missing', async () => {
    const fetchImpl = (async () => {
      throw new Error('network');
    }) as typeof fetch;
    expect(
      (await suggestAddresses({ query: '123 Main', sessionToken: 's', env: {}, fetchImpl }))
        .suggestions,
    ).toEqual([]);
    expect(
      (
        await suggestAddresses({
          query: 'Mai',
          sessionToken: 's',
          env: { ADDRESS_SUGGEST_PROVIDER: 'demo' },
          fetchImpl,
        })
      ).suggestions,
    ).toEqual([]);
    const mapbox = await suggestAddresses({
      query: '100 East Main',
      sessionToken: 'session-1',
      env: { ADDRESS_SUGGEST_PROVIDER: 'mapbox' },
      fetchImpl,
    });
    expect(mapbox.suggestions).toEqual([]);
    const google = await suggestAddresses({
      query: '100 East Main',
      sessionToken: 'session-1',
      env: { ADDRESS_SUGGEST_PROVIDER: 'google' },
      fetchImpl,
    });
    expect(google.suggestions).toEqual([]);
    expect(ADDRESS_BIAS.latitude).toBeCloseTo(38.040278, 4);
    expect(ADDRESS_BIAS.longitude).not.toBeCloseTo(-84.4101912, 2);
  });
});
