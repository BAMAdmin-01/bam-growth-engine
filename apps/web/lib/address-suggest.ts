/**
 * Address suggestions. The provider flag defaults to none.
 * Mapbox and Google stay idle unless their server env vars are set.
 * Demo uses Photon (photon.komoot.io), whose terms allow a project search
 * box with fair use. It is not Nominatim. Nothing here geocodes the travel fee.
 */

export const ADDRESS_SUGGEST_PROVIDERS = ['none', 'demo', 'mapbox', 'google'] as const;
export type AddressSuggestProvider = (typeof ADDRESS_SUGGEST_PROVIDERS)[number];

export interface AddressSuggestion {
  id: string;
  label: string;
  street: string;
  city: string;
  region: string;
  postalCode: string;
}

/** Lexington city center, 38°02′25″N 84°30′11″W. Not the shop routing origin. */
export const ADDRESS_BIAS = {
  latitude: 38 + 2 / 60 + 25 / 3600,
  longitude: -(84 + 30 / 60 + 11 / 3600),
};

/** Kentucky bounding box: min lon, min lat, max lon, max lat. */
export const KENTUCKY_BBOX = '-89.57,36.49,-81.96,39.15';

export const ADDRESS_SUGGEST_MIN_CHARS = 4;

export function addressSuggestProvider(
  env: Record<string, string | undefined> = process.env,
): AddressSuggestProvider {
  if (env.PRODUCTION === 'true') return 'none';
  const raw = env.ADDRESS_SUGGEST_PROVIDER ?? 'none';
  if (raw === 'demo' || raw === 'mapbox' || raw === 'google') return raw;
  return 'none';
}

export function parsePhotonFeatures(payload: unknown): AddressSuggestion[] {
  const features =
    payload && typeof payload === 'object' && 'features' in payload
      ? (payload as { features?: unknown }).features
      : null;
  if (!Array.isArray(features)) return [];
  const suggestions: AddressSuggestion[] = [];
  for (const feature of features) {
    if (!feature || typeof feature !== 'object') continue;
    const properties = (feature as { properties?: Record<string, unknown> }).properties ?? {};
    const country = String(properties.countrycode ?? properties.country ?? '').toUpperCase();
    if (country && country !== 'US' && country !== 'UNITED STATES') continue;
    const house = String(properties.housenumber ?? '').trim();
    const streetName = String(properties.street ?? properties.name ?? '').trim();
    const street = [house, streetName].filter(Boolean).join(' ');
    const city = String(
      properties.city ?? properties.town ?? properties.village ?? properties.county ?? '',
    ).trim();
    const region = String(properties.state ?? '').trim();
    const postalCode = String(properties.postcode ?? '')
      .replace(/\D/g, '')
      .slice(0, 5);
    if (!street || !city || postalCode.length !== 5) continue;
    const id = String(
      (feature as { properties?: { osm_id?: unknown } }).properties?.osm_id ?? suggestions.length,
    );
    suggestions.push({
      id,
      label: `${street}, ${city}, ${region} ${postalCode}`.replace(/\s+/g, ' ').trim(),
      street,
      city,
      region,
      postalCode,
    });
  }
  return suggestions.slice(0, 5);
}

export function parseMapboxSuggestions(payload: unknown): AddressSuggestion[] {
  const list =
    payload && typeof payload === 'object' && 'suggestions' in payload
      ? (payload as { suggestions?: unknown }).suggestions
      : null;
  if (!Array.isArray(list)) return [];
  const suggestions: AddressSuggestion[] = [];
  for (const item of list) {
    if (!item || typeof item !== 'object') continue;
    const row = item as Record<string, unknown>;
    const context = (row.context ?? {}) as Record<string, { name?: string } | undefined>;
    const street = String(row.name ?? row.address ?? '').trim();
    const city = String(context.place?.name ?? '').trim();
    const region = String(context.region?.name ?? '').trim();
    const postalCode = String(context.postcode?.name ?? '')
      .replace(/\D/g, '')
      .slice(0, 5);
    if (!street || !city || postalCode.length !== 5) continue;
    suggestions.push({
      id: String(row.mapbox_id ?? suggestions.length),
      label: `${street}, ${city}, ${region} ${postalCode}`.replace(/\s+/g, ' ').trim(),
      street,
      city,
      region,
      postalCode,
    });
  }
  return suggestions.slice(0, 5);
}

export async function suggestAddresses(input: {
  query: string;
  sessionToken: string;
  env?: Record<string, string | undefined>;
  fetchImpl?: typeof fetch;
}): Promise<{ provider: AddressSuggestProvider; suggestions: AddressSuggestion[]; demo: boolean }> {
  const env = input.env ?? process.env;
  const provider = addressSuggestProvider(env);
  const query = input.query.trim();
  if (provider === 'none' || query.length < ADDRESS_SUGGEST_MIN_CHARS) {
    return { provider, suggestions: [], demo: provider === 'demo' };
  }
  const fetchImpl = input.fetchImpl ?? fetch;
  try {
    if (provider === 'demo') {
      const url = new URL('https://photon.komoot.io/api/');
      url.searchParams.set('q', query);
      url.searchParams.set('limit', '5');
      url.searchParams.set('lang', 'en');
      url.searchParams.set('lat', String(ADDRESS_BIAS.latitude));
      url.searchParams.set('lon', String(ADDRESS_BIAS.longitude));
      url.searchParams.set('bbox', KENTUCKY_BBOX);
      const response = await fetchImpl(url, { signal: AbortSignal.timeout(4000) });
      if (!response.ok) return { provider, suggestions: [], demo: true };
      return { provider, suggestions: parsePhotonFeatures(await response.json()), demo: true };
    }
    if (provider === 'mapbox') {
      const token = env.MAPBOX_ACCESS_TOKEN;
      if (!token) return { provider, suggestions: [], demo: false };
      const url = new URL('https://api.mapbox.com/search/searchbox/v1/suggest');
      url.searchParams.set('q', query);
      url.searchParams.set('access_token', token);
      url.searchParams.set('session_token', input.sessionToken);
      url.searchParams.set('language', 'en');
      url.searchParams.set('country', 'US');
      url.searchParams.set('proximity', `${ADDRESS_BIAS.longitude},${ADDRESS_BIAS.latitude}`);
      url.searchParams.set('bbox', KENTUCKY_BBOX);
      url.searchParams.set('limit', '5');
      url.searchParams.set('types', 'address');
      const response = await fetchImpl(url, { signal: AbortSignal.timeout(4000) });
      if (!response.ok) return { provider, suggestions: [], demo: false };
      return { provider, suggestions: parseMapboxSuggestions(await response.json()), demo: false };
    }
    if (!env.GOOGLE_PLACES_API_KEY) return { provider, suggestions: [], demo: false };
    // Places Autocomplete is stubbed. The key is not set, and this build does not send a paid request.
    void input.sessionToken;
    return { provider, suggestions: [], demo: false };
  } catch {
    return { provider, suggestions: [], demo: provider === 'demo' };
  }
}
