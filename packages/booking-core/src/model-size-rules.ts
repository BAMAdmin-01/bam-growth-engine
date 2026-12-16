/**
 * Bailey can change these lists. They decide the price class before the
 * NHTSA vehicle-type default. Half-ton pickups are Truck. HD and Super Duty
 * are Large/XL Truck. Regenerating the map applies a change to every model.
 */
export const sizeClassIds = ['car', 'suv', 'truck', 'large_suv', 'large_truck', 'minivan'] as const;
export type ModelSizeId = (typeof sizeClassIds)[number];
export type ModelSizeConfidence = 'rule-derived' | 'judgment' | 'confirmed';

export interface SizeDecision {
  sizeId: ModelSizeId;
  source: string;
  confidence: ModelSizeConfidence;
  note: string;
  /** Not booked online. A size change cannot clear this. */
  quoteOnly?: boolean;
}

export const CONFIRMED_BY_BAILEY = 'Confirmed by Bailey 2026-12-15.';

/** Half-ton and compact pickups. Not the HD trucks below. */
export const halfTonModels = [
  'F-150',
  'F-150 Lightning',
  'Silverado 1500',
  'Silverado LTD',
  'Sierra 1500',
  'Ram 1500',
  '1500',
  'Tundra',
  'Titan',
  'Tacoma',
  'Frontier',
  'Ranger',
  'Colorado',
  'Canyon',
  'Ridgeline',
  'Maverick',
  'Gladiator',
  'Santa Cruz',
] as const;

/**
 * Large/XL Truck. HD, Super Duty, and 2500/3500 names.
 * Matched only when the half-ton list did not match.
 */
export const largeTruckPattern =
  /\b(F-2[45]0|F-3[05]0|F-4[05]0|F-550|F-600|F-650|F-750|2500|3500|4500|5500|Super Duty|\bHD\b)\b/i;

/**
 * Full-size and Bailey-confirmed 3-row SUVs.
 * Names match the whole NHTSA model. "Grand Cherokee" is not in this list.
 */
export const largeSuvModels = [
  'Tahoe',
  'Suburban',
  'Expedition',
  'Expedition MAX',
  'Yukon',
  'Yukon XL',
  'Sequoia',
  'Armada',
  'Navigator',
  'Escalade',
  'Escalade ESV',
  'Wagoneer',
  'Wagoneer L',
  'Grand Wagoneer',
  'Grand Wagoneer L',
  'QX80',
  'GLS',
  'X7',
  'Telluride',
  'Palisade',
  'Highlander',
  'Grand Highlander',
  'Pilot',
  'Explorer',
  'Atlas',
  'Traverse',
  'Pathfinder',
  'CX-90',
  'Ascent',
  'Enclave',
  'Grand Cherokee L',
] as const;

/**
 * Exact NHTSA model names that are not booked online.
 * Transit Connect and Promaster City are compact vans. They are still vans,
 * so they are quoted rather than priced as Compact/Mid SUVs.
 */
export const quoteVanModels = [
  'Transit',
  'Transit Connect',
  'Sprinter',
  'eSprinter',
  'Express',
  'Savana',
  'ProMaster 1500',
  'ProMaster 2500',
  'ProMaster 3500',
  'Promaster City',
  'E-150',
  'E-250',
  'E-350',
  'E-450',
  'Ram Van',
  'Vandura',
  'Rally',
  'Safari',
  'Astro',
  'Astro Van',
  'NV',
  'NV200',
  'Metris',
  'City Express',
  'Cargo Van',
] as const;

export const minivanModels = [
  'Odyssey',
  'Sienna',
  'Carnival',
  'Pacifica',
  'Grand Caravan',
  'Caravan',
  'Town & Country',
  'Town and Country',
  'Sedona',
  'Quest',
  'Routan',
  'Freestar',
  'Windstar',
  'Voyager',
  'Grand Voyager',
  'Uplander',
  'Venture',
  'Montana',
  'Aerostar',
  'Previa',
  'MPV',
  'Entourage',
  'Villager',
  'Silhouette',
  'Trans Sport',
  'Rondo',
  'Mazda5',
] as const;

/** Still unconfirmed. Titan XD is not its own NHTSA model. */
export const judgmentModels: Record<string, SizeDecision> = {};

/** A model whose class changed. These years win over the lists above. */
export const yearOverrides: Array<{
  make: string;
  model: string;
  yearFrom: number;
  yearTo: number;
  decision: SizeDecision;
}> = [
  {
    make: 'Chrysler',
    model: 'Pacifica',
    yearFrom: 2004,
    yearTo: 2009,
    decision: {
      sizeId: 'suv',
      source: 'year-override',
      confidence: 'rule-derived',
      note: 'First Pacifica was a crossover, not the later minivan.',
    },
  },
  {
    make: 'Chrysler',
    model: 'Pacifica',
    yearFrom: 2017,
    yearTo: 2027,
    decision: {
      sizeId: 'minivan',
      source: 'year-override',
      confidence: 'rule-derived',
      note: 'Minivan generation.',
    },
  },
];

const halfTon = new Set<string>(halfTonModels);
const largeSuv = new Set<string>(largeSuvModels);
const minivan = new Set<string>(minivanModels);
const quoteVans = new Set<string>(quoteVanModels);
const confirmedLargeSuv = new Set<string>([
  'Telluride',
  'Palisade',
  'Highlander',
  'Grand Highlander',
  'Pilot',
  'Explorer',
  'Atlas',
  'Traverse',
  'Pathfinder',
  'CX-90',
  'Ascent',
  'Enclave',
  'Grand Cherokee L',
]);
const compactQuoteVans = new Set(['Transit Connect', 'Promaster City', 'NV200', 'City Express']);

export function classifyModel(
  model: string,
  vehicleType: string,
  make: string,
  year: number,
): SizeDecision {
  if (quoteVans.has(model)) {
    return {
      sizeId: 'large_truck',
      quoteOnly: true,
      source: 'van-quote',
      confidence: 'confirmed',
      note: compactQuoteVans.has(model)
        ? `${CONFIRMED_BY_BAILEY} Compact van. Quoted instead of booked. Not priced as a Compact/Mid SUV.`
        : `${CONFIRMED_BY_BAILEY} Van. Not booked online. Request a quote. No deposit.`,
    };
  }
  if (model === 'Grand Cherokee') {
    return {
      sizeId: 'suv',
      source: 'bailey-grand-cherokee',
      confidence: 'confirmed',
      note: `${CONFIRMED_BY_BAILEY} Two-row Grand Cherokee stays Compact/Mid SUV. The name is matched exactly, not as a prefix.`,
    };
  }
  if (confirmedLargeSuv.has(model)) {
    return {
      sizeId: 'large_suv',
      source: 'bailey-large-suv',
      confidence: 'confirmed',
      note: `${CONFIRMED_BY_BAILEY} Large/XL SUV.`,
    };
  }
  const override = yearOverrides.find(
    (row) => row.make === make && row.model === model && year >= row.yearFrom && year <= row.yearTo,
  );
  if (override) return override.decision;
  const judgment = judgmentModels[model];
  if (judgment) return judgment;
  if (largeTruckPattern.test(model) && !halfTon.has(model)) {
    return {
      sizeId: 'large_truck',
      source: 'hd-truck-rule',
      confidence: 'rule-derived',
      note: 'HD, Super Duty, or 2500/3500 pattern in the size config.',
    };
  }
  if (halfTon.has(model)) {
    return {
      sizeId: 'truck',
      source: 'half-ton-rule',
      confidence: 'rule-derived',
      note: 'Half-ton or compact pickup in the size config.',
    };
  }
  if (minivan.has(model)) {
    return {
      sizeId: 'minivan',
      source: 'minivan-rule',
      confidence: 'rule-derived',
      note: 'Minivan name in the size config.',
    };
  }
  if (largeSuv.has(model)) {
    return {
      sizeId: 'large_suv',
      source: 'full-size-suv-rule',
      confidence: 'rule-derived',
      note: 'Full-size SUV name in the size config.',
    };
  }
  if (vehicleType === 'Passenger Car') {
    return {
      sizeId: 'car',
      source: 'nhtsa-vehicle-type',
      confidence: 'rule-derived',
      note: 'NHTSA passenger car with no size override.',
    };
  }
  if (vehicleType === 'Truck') {
    return {
      sizeId: 'truck',
      source: 'nhtsa-vehicle-type',
      confidence: 'rule-derived',
      note: 'NHTSA truck with no HD override. Confirm if this is a heavier truck.',
    };
  }
  if (vehicleType === 'Multipurpose Passenger Vehicle (MPV)') {
    return {
      sizeId: 'suv',
      source: 'nhtsa-vehicle-type',
      confidence: 'rule-derived',
      note: 'NHTSA multipurpose vehicle with no full-size or minivan override.',
    };
  }
  return {
    sizeId: 'car',
    source: 'none',
    confidence: 'rule-derived',
    note: 'No size rule for this model.',
  };
}
