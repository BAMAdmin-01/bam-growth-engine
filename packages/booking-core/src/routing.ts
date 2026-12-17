import {
  feeForUnroundedMiles,
  standardMileagePolicy,
  type MileagePolicy,
  type TravelAssessment,
  type TravelZone,
} from './travel';

export interface GeoPoint {
  lat: number;
  lon: number;
}

/**
 * Road routing only. Implementations must not invent a straight-line distance.
 * Return null when geocoding or the road route fails.
 */
export interface RoutingProvider {
  geocode(query: string, signal: AbortSignal): Promise<GeoPoint | null>;
  drivingMiles(from: GeoPoint, to: GeoPoint, signal: AbortSignal): Promise<number | null>;
}

export interface TravelFeeResolution {
  verificationStatus: 'verified' | 'manual_review_required';
  overrideApplied: boolean;
  travelFeeUsd: 0 | 35 | 50 | null;
  travelFeeCents: number | null;
  drivingMiles: number | null;
  preliminaryFeeCents: number | null;
  feeChange: 'same' | 'adjusted' | 'review';
  zoneId: string | null;
  zoneName: string | null;
  message: string;
}

const REVIEW_MESSAGE =
  'We could not confirm the driving route to that address. BAM will confirm the exact travel fee. It is not estimated from a straight line.';

function review(preliminary: TravelAssessment | null): TravelFeeResolution {
  return {
    verificationStatus: 'manual_review_required',
    overrideApplied: false,
    travelFeeUsd: null,
    travelFeeCents: null,
    drivingMiles: null,
    preliminaryFeeCents: preliminary?.feeCents ?? null,
    feeChange: 'review',
    zoneId: null,
    zoneName: null,
    message: REVIEW_MESSAGE,
  };
}

function messageFor(zoneName: string, feeCents: number | null, same: boolean): string {
  if (feeCents === null) {
    return 'The driving route is beyond 45 miles. This visit needs a custom travel quote, once for the stop, not per vehicle.';
  }
  const dollars = feeCents === 0 ? '$0' : `$${(feeCents / 100).toFixed(0)}`;
  if (same) {
    return `The driving route matches the preliminary travel fee of ${dollars}, once for this visit.`;
  }
  return `The driving route changes the travel fee to ${dollars}, once for this visit. That replaces the preliminary ZIP estimate.`;
}

/**
 * Parked on 2026-12-15. Checkout does not call this.
 * The travel fee is the audited ZIP-center tier, not a route to the customer.
 * A failed geocode, a missing route, or a timeout never becomes a straight-line fee.
 */
export async function resolveTravelFeeForAddress(input: {
  addressLine1: string;
  city: string;
  region: string;
  zip: string;
  zones: TravelZone[];
  origin: GeoPoint;
  provider: RoutingProvider;
  preliminary: TravelAssessment | null;
  policy?: MileagePolicy;
  /** 40410, 40536, and any other row that must not be auto-priced. */
  forceManualReview?: boolean;
  timeoutMs?: number;
}): Promise<TravelFeeResolution> {
  if (input.forceManualReview) return review(input.preliminary);
  const timeoutMs = input.timeoutMs ?? 4000;
  const policy = input.policy ?? standardMileagePolicy;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const query = `${input.addressLine1}, ${input.city}, ${input.region} ${input.zip}`;
    const point = await input.provider.geocode(query, controller.signal).catch(() => null);
    if (!point || controller.signal.aborted) return review(input.preliminary);
    const miles = await input.provider
      .drivingMiles(input.origin, point, controller.signal)
      .catch(() => null);
    if (miles === null || !Number.isFinite(miles) || miles < 0 || controller.signal.aborted) {
      return review(input.preliminary);
    }
    const priced = feeForUnroundedMiles(miles, policy);
    const feeCents = priced.feeCents;
    const same = feeCents !== null && feeCents === (input.preliminary?.feeCents ?? null);
    const zone = input.zones.find(
      (item) => item.outcome === priced.outcome && item.feeCents === feeCents,
    );
    const zoneName = zone?.name ?? 'Zone 4';
    return {
      verificationStatus: 'verified',
      overrideApplied: true,
      travelFeeUsd: priced.feeUsd,
      travelFeeCents: feeCents,
      drivingMiles: miles,
      preliminaryFeeCents: input.preliminary?.feeCents ?? null,
      feeChange: feeCents === null ? 'adjusted' : same ? 'same' : 'adjusted',
      zoneId: zone?.id ?? null,
      zoneName,
      message: messageFor(zoneName, feeCents, same),
    };
  } finally {
    clearTimeout(timer);
  }
}

/** Free Nominatim geocode and OSRM road route. No paid key. No straight-line backup. */
export function createRoadRoutingProvider(fetchImpl: typeof fetch = fetch): RoutingProvider {
  return {
    async geocode(query, signal) {
      const url = new URL('https://nominatim.openstreetmap.org/search');
      url.searchParams.set('format', 'jsonv2');
      url.searchParams.set('limit', '1');
      url.searchParams.set('q', query);
      const response = await fetchImpl(url, {
        signal,
        headers: { accept: 'application/json', 'user-agent': 'BAM-Mobile-Detailing-staging/1.0' },
      });
      if (!response.ok) return null;
      const body = (await response.json()) as Array<{ lat?: string; lon?: string }>;
      const hit = body[0];
      if (!hit?.lat || !hit.lon) return null;
      const lat = Number(hit.lat);
      const lon = Number(hit.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
      return { lat, lon };
    },
    async drivingMiles(from, to, signal) {
      const path = `${from.lon},${from.lat};${to.lon},${to.lat}`;
      const url = `https://router.project-osrm.org/route/v1/driving/${path}?overview=false`;
      const response = await fetchImpl(url, { signal, headers: { accept: 'application/json' } });
      if (!response.ok) return null;
      const body = (await response.json()) as {
        code?: string;
        routes?: Array<{ distance?: number }>;
      };
      if (body.code !== 'Ok' || !body.routes?.[0] || typeof body.routes[0].distance !== 'number') {
        return null;
      }
      return body.routes[0].distance / 1609.344;
    },
  };
}
