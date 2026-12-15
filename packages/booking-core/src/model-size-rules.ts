/**
 * Bailey can change these lists. They decide the price class before the
 * NHTSA vehicle-type default. Half-ton pickups are Truck. HD and Super Duty
 * are Large/XL Truck. Regenerating the map applies a change to every model.
 */
export const sizeClassIds = ['car', 'suv', 'truck', 'large_suv', 'large_truck', 'minivan'] as const;
export type ModelSizeId = (typeof sizeClassIds)[number];
export type ModelSizeConfidence = 'rule-derived' | 'judgment';

export interface SizeDecision {
  sizeId: ModelSizeId;
  source: string;
  confidence: ModelSizeConfidence;
  note: string;
}

/** Half-ton and compact pickups. Not the HD trucks below. */
export const halfTonModels = [
  'F-150',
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

/** Full-size truck-based SUVs. Midsize 3-rows are judgment calls, not this list. */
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
  'Astro',
  'Safari',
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

/**
 * Proposed class for Bailey to confirm. These are not verified shop rules.
 * Midsize 3-row crossovers stay Compact/Mid SUV until Bailey says otherwise.
 */
export const judgmentModels: Record<string, SizeDecision> = {
  Telluride: {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV.',
  },
  Palisade: {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV.',
  },
  'Grand Highlander': {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV.',
  },
  Pilot: {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV.',
  },
  Explorer: {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV.',
  },
  Atlas: {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV.',
  },
  Traverse: {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV.',
  },
  Highlander: {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV.',
  },
  Pathfinder: {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV.',
  },
  'CX-90': {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV.',
  },
  'Grand Cherokee': {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize SUV. Confirm Compact/Mid SUV versus Large/XL SUV.',
  },
  'Grand Cherokee L': {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Extended 3-row Grand Cherokee. Confirm Compact/Mid SUV versus Large/XL SUV.',
  },
  Ascent: {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV.',
  },
  Enclave: {
    sizeId: 'suv',
    source: 'judgment-3-row',
    confidence: 'judgment',
    note: 'Midsize 3-row. Confirm if this should be Large/XL SUV instead of Compact/Mid SUV.',
  },
  'Titan XD': {
    sizeId: 'large_truck',
    source: 'judgment-xd',
    confidence: 'judgment',
    note: 'Heavier than a half-ton Titan and lighter than a 2500. Confirm Truck versus Large/XL Truck.',
  },
  Transit: {
    sizeId: 'large_truck',
    source: 'judgment-van',
    confidence: 'judgment',
    note: 'Full-size van. No van class. Proposed Large/XL Truck.',
  },
  Sprinter: {
    sizeId: 'large_truck',
    source: 'judgment-van',
    confidence: 'judgment',
    note: 'Full-size van. No van class. Proposed Large/XL Truck.',
  },
  Express: {
    sizeId: 'large_truck',
    source: 'judgment-van',
    confidence: 'judgment',
    note: 'Full-size van. No van class. Proposed Large/XL Truck.',
  },
  Savana: {
    sizeId: 'large_truck',
    source: 'judgment-van',
    confidence: 'judgment',
    note: 'Full-size van. No van class. Proposed Large/XL Truck.',
  },
  ProMaster: {
    sizeId: 'large_truck',
    source: 'judgment-van',
    confidence: 'judgment',
    note: 'Full-size van. No van class. Proposed Large/XL Truck.',
  },
  'Transit Connect': {
    sizeId: 'suv',
    source: 'judgment-van',
    confidence: 'judgment',
    note: 'Compact van. No van class. Proposed Compact/Mid SUV.',
  },
  'ProMaster 1500': {
    sizeId: 'large_truck',
    source: 'judgment-van',
    confidence: 'judgment',
    note: 'Full-size van. No van class. Proposed Large/XL Truck.',
  },
  'ProMaster 2500': {
    sizeId: 'large_truck',
    source: 'judgment-van',
    confidence: 'judgment',
    note: 'Full-size van. No van class. Proposed Large/XL Truck.',
  },
  'ProMaster 3500': {
    sizeId: 'large_truck',
    source: 'judgment-van',
    confidence: 'judgment',
    note: 'Full-size van. No van class. Proposed Large/XL Truck.',
  },
  'Promaster City': {
    sizeId: 'suv',
    source: 'judgment-van',
    confidence: 'judgment',
    note: 'Compact van. No van class. Proposed Compact/Mid SUV.',
  },
};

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

export function classifyModel(
  model: string,
  vehicleType: string,
  make: string,
  year: number,
): SizeDecision {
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
