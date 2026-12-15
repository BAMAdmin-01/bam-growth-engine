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
  /**
   * Priority markets use the 30-mile table. Standard ZIPs use 25.
   * The function must not rewrite the audited rows.
   */
  policyForZip?: (zip: string) => MileagePolicy;
  /**
   * Admin-editable fee for a listed ZIP. Applied before the center-mile rule.
   * Does not change the audited row.
   */
  feeOverrides?: readonly { zip: string; feeCents: number }[];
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
  reason: 'estimated' | 'custom_quote' | 'unknown_zip' | 'manual_review' | 'address_required';
}

/** Complimentary cap differs. The other bands are the same. Miles are not rounded. */
export interface MileagePolicy {
  id: 'standard' | 'priority';
  complimentaryMaxMiles: number;
  fee35MaxMiles: number;
  fee50MaxMiles: number;
}

export const standardMileagePolicy: MileagePolicy = {
  id: 'standard',
  complimentaryMaxMiles: 25,
  fee35MaxMiles: 35,
  fee50MaxMiles: 45,
};

export const priorityMileagePolicy: MileagePolicy = {
  id: 'priority',
  complimentaryMaxMiles: 30,
  fee35MaxMiles: 35,
  fee50MaxMiles: 45,
};

export interface MileageFee {
  feeCents: number | null;
  feeUsd: 0 | 35 | 50 | null;
  outcome: 'included' | 'fee' | 'custom_quote';
}

/**
 * Tier from the exact one-way miles. 25.04 is not treated as 25.
 * Rounding is only for display, via displayMiles.
 */
export function feeForUnroundedMiles(miles: number, policy: MileagePolicy): MileageFee {
  if (!Number.isFinite(miles) || miles < 0) {
    return { feeCents: null, feeUsd: null, outcome: 'custom_quote' };
  }
  if (miles <= policy.complimentaryMaxMiles) return { feeCents: 0, feeUsd: 0, outcome: 'included' };
  if (miles <= policy.fee35MaxMiles) return { feeCents: 3500, feeUsd: 35, outcome: 'fee' };
  if (miles <= policy.fee50MaxMiles) return { feeCents: 5000, feeUsd: 50, outcome: 'fee' };
  return { feeCents: null, feeUsd: null, outcome: 'custom_quote' };
}

/** One decimal for a sentence. Never pass this into feeForUnroundedMiles. */
export function displayMiles(miles: number): string {
  return (Math.round(miles * 10) / 10).toFixed(1);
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
    const override = config.feeOverrides?.find((item) => item.zip === normalized);
    if (override) {
      const zone = config.zones.find((item) => item.feeCents === override.feeCents);
      return {
        zip: normalized,
        status: 'estimated',
        zoneId: zone?.id ?? null,
        zoneName: zone?.name ?? null,
        outcome: override.feeCents === 0 ? 'included' : 'fee',
        feeCents: override.feeCents,
        pending: false,
        preliminary: false,
        reason: 'estimated',
      };
    }
    if (row.spansMultipleTiers) {
      if (row.townCenterDrivingMiles == null) {
        return {
          zip: normalized,
          status: 'review_required',
          zoneId: null,
          zoneName: null,
          outcome: 'review_required',
          feeCents: null,
          pending: true,
          preliminary: false,
          reason: 'manual_review',
        };
      }
      const policy = config.policyForZip?.(normalized) ?? standardMileagePolicy;
      const priced = feeForUnroundedMiles(row.townCenterDrivingMiles, policy);
      if (priced.outcome === 'custom_quote' || priced.feeCents === null) {
        return {
          zip: normalized,
          status: 'review_required',
          zoneId: 'zone_4',
          zoneName: 'Zone 4',
          outcome: 'custom_quote',
          feeCents: null,
          pending: true,
          preliminary: false,
          reason: 'custom_quote',
        };
      }
      const zone = config.zones.find(
        (item) => item.outcome === priced.outcome && item.feeCents === priced.feeCents,
      );
      return {
        zip: normalized,
        status: 'estimated',
        zoneId: zone?.id ?? null,
        zoneName: zone?.name ?? null,
        outcome: priced.outcome,
        feeCents: priced.feeCents,
        pending: false,
        preliminary: false,
        reason: 'estimated',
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
