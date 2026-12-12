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

export interface TravelConfig {
  zones: TravelZone[];
  mappings: ZipZoneMapping[];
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
  preliminary: true;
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

export function assessTravel(zip: string, config: TravelConfig): TravelAssessment | null {
  const normalized = normalizeTravelZip(zip);
  if (!normalized) return null;
  const mapping = config.mappings.find((row) => row.zip === normalized);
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
    };
  }
  if (zone.outcome === 'custom_quote' || zone.feeCents === null) {
    return {
      zip: normalized,
      status: 'review_required',
      zoneId: zone.id,
      zoneName: zone.name,
      outcome: 'custom_quote',
      feeCents: null,
      pending: true,
      preliminary: true,
    };
  }
  return {
    zip: normalized,
    status: 'estimated',
    zoneId: zone.id,
    zoneName: zone.name,
    outcome: zone.outcome,
    feeCents: zone.feeCents,
    pending: false,
    preliminary: true,
  };
}
