/**
 * Travel zones are data. Admin can replace the arrays later.
 * A fee is once per visit, never once per vehicle.
 */

export interface TravelZone {
  id: string;
  name: string;
  /** Miles above this value fall in the zone. Zero means the zone starts at 0. */
  minMiles: number;
  /** Inclusive cap. Null means no cap. */
  maxMiles: number | null;
  /** Null when the fee is not a number yet (custom quote). */
  feeCents: number | null;
  outcome: 'included' | 'fee' | 'custom_quote';
}

export interface ZipZoneMapping {
  zip: string;
  zoneId: string;
}

export type TravelTier = 1 | 2 | 3 | 4;

export interface AuditedServiceAreaZip {
  zip: string;
  community: string;
  state: string;
  representativeDrivingMiles: number | null;
  minBoundaryDrivingMiles: number | null;
  maxBoundaryDrivingMiles: number | null;
  preliminaryTier: TravelTier | null;
  preliminaryFeeUsd: 0 | 35 | 50 | null;
  spansMultipleTiers: boolean;
  minTier: TravelTier | null;
  maxTier: TravelTier | null;
  boundaryUncertainty: 'low' | 'medium' | 'high' | 'unknown';
  verificationStatus: string;
  townCenterDrivingMiles: number | null;
  townCenterTier: TravelTier | null;
  verifiedDate: string;
  routingProvider: string;
}

export interface TravelConfig {
  zones: TravelZone[];
  /** Used when the full ZIP audit rows are not loaded. */
  mappings?: ZipZoneMapping[];
  zips?: AuditedServiceAreaZip[];
}

export interface TravelAssessment {
  zip: string;
  status: 'estimated' | 'review_required';
  zoneId: string | null;
  zoneName: string | null;
  outcome: 'included' | 'fee' | 'custom_quote' | 'review_required';
  /** Null when the fee is not known. Never treat null as $0. */
  feeCents: number | null;
  pending: boolean;
  preliminary: boolean;
  reason: 'estimated' | 'custom_quote' | 'unknown_zip' | 'manual_review';
}

export function normalizeTravelZip(value: string): string | null {
  const digits = value.trim();
  return /^\d{5}$/.test(digits) ? digits : null;
}

/** One-way driving miles. 25 is Zone 1. 25.1 is Zone 2. 45 is Zone 3. Above 45 is Zone 4. */
export function zoneForOneWayMiles(miles: number, zones: TravelZone[]): TravelZone | null {
  if (!Number.isFinite(miles) || miles < 0) return null;
  for (const zone of zones) {
    const aboveMin = zone.minMiles === 0 ? miles >= 0 : miles > zone.minMiles;
    const withinMax = zone.maxMiles === null || miles <= zone.maxMiles;
    if (aboveMin && withinMax) return zone;
  }
  return null;
}

const MANUAL_REVIEW = new Set([
  'manual_review_required',
  'special_use_no_residential_addresses_review',
]);

export function zipNeedsManualReview(row: AuditedServiceAreaZip): boolean {
  return MANUAL_REVIEW.has(row.verificationStatus) || row.preliminaryTier === null;
}

function fromZone(
  zip: string,
  zone: TravelZone | undefined,
  reason: TravelAssessment['reason'],
): TravelAssessment {
  if (!zone || zone.outcome === 'custom_quote' || zone.feeCents === null) {
    return {
      zip,
      status: 'review_required',
      zoneId: zone?.id ?? null,
      zoneName: zone?.name ?? null,
      outcome: zone ? 'custom_quote' : 'review_required',
      feeCents: null,
      pending: true,
      preliminary: true,
      reason: zone ? 'custom_quote' : reason,
    };
  }
  return {
    zip,
    status: 'estimated',
    zoneId: zone.id,
    zoneName: zone.name,
    outcome: zone.outcome,
    feeCents: zone.feeCents,
    pending: false,
    preliminary: true,
    reason: 'estimated',
  };
}

export function assessTravel(zip: string, config: TravelConfig): TravelAssessment | null {
  const normalized = normalizeTravelZip(zip);
  if (!normalized) return null;
  const row = config.zips?.find((item) => item.zip === normalized);
  if (config.zips) {
    if (!row) {
      return {
        zip: normalized,
        status: 'review_required',
        zoneId: null,
        zoneName: null,
        outcome: 'review_required',
        feeCents: null,
        pending: true,
        preliminary: true,
        reason: 'unknown_zip',
      };
    }
    if (zipNeedsManualReview(row)) {
      return {
        zip: normalized,
        status: 'review_required',
        zoneId: null,
        zoneName: null,
        outcome: 'review_required',
        feeCents: null,
        pending: true,
        preliminary: true,
        reason: 'manual_review',
      };
    }
    const zone = config.zones.find((item) => item.id === `zone_${row.preliminaryTier}`);
    return fromZone(normalized, zone, 'unknown_zip');
  }
  const mapping = config.mappings?.find((item) => item.zip === normalized);
  const zone = mapping ? config.zones.find((item) => item.id === mapping.zoneId) : undefined;
  if (!mapping || !zone) {
    return {
      zip: normalized,
      status: 'review_required',
      zoneId: null,
      zoneName: null,
      outcome: 'review_required',
      feeCents: null,
      pending: true,
      preliminary: true,
      reason: 'unknown_zip',
    };
  }
  return fromZone(normalized, zone, 'unknown_zip');
}
