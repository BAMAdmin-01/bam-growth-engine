import { vehicleMakes } from './vehicle-makes';

export { vehicleMakes };

/** Current model year plus one, back through 1990. */
export const OLDEST_VEHICLE_YEAR = 1990;

/** Quick-pick years. Older years stay in the searchable list. */
export const YEAR_BUBBLE_COUNT = 12;

/** Quick-pick models after the NHTSA list for that year is known. */
export const MODEL_BUBBLE_COUNT = 28;

/**
 * Approximate 2024 US new light-vehicle sales order.
 * Cox Automotive's full-year 2024 brand rankings and GoodCarBadCar's public
 * brand totals put Ford and Toyota first, then Chevrolet and Honda. Tesla's
 * reported total moves a place or two by source. This is not a live feed.
 * "RAM" is the NHTSA spelling of Ram.
 */
export const popularMakes = [
  'Ford',
  'Toyota',
  'Chevrolet',
  'Honda',
  'Nissan',
  'Hyundai',
  'Kia',
  'Jeep',
  'Subaru',
  'GMC',
  'RAM',
  'Tesla',
  'Mazda',
  'Volkswagen',
  'BMW',
  'Mercedes-Benz',
  'Lexus',
  'Dodge',
  'Audi',
  'Buick',
] as const;

/**
 * Approximate US model popularity, in NHTSA spellings.
 * Order follows public 2024 model sales (GoodCarBadCar and Cox Automotive):
 * RAV4, F-150, Camry, CR-V, and so on. A bubble is shown only when that
 * model is in the NHTSA list for the chosen year. Vans stay in the list
 * so choosing one still requests a quote.
 */
export const popularModels: Record<string, readonly string[]> = {
  Toyota: [
    'RAV4',
    'Camry',
    'Corolla',
    'Tacoma',
    'Tundra',
    'Highlander',
    '4Runner',
    'Sienna',
    'Grand Highlander',
    'Prius',
    'Corolla Cross',
    'Sequoia',
    'Crown',
    'bZ4X',
    'Land Cruiser',
    'Venza',
    'Avalon',
  ],
  Ford: [
    'F-150',
    'F-150 Lightning',
    'F-250',
    'F-350',
    'F-450',
    'Ranger',
    'Maverick',
    'Bronco',
    'Bronco Sport',
    'Escape',
    'Edge',
    'Explorer',
    'Expedition',
    'Expedition MAX',
    'Mustang',
    'Mustang Mach-E',
    'Ecosport',
    'Fusion',
    'Focus',
    'Fiesta',
    'Flex',
    'Taurus',
    'Transit',
    'Transit Connect',
  ],
  Chevrolet: [
    'Silverado',
    'Equinox',
    'Tahoe',
    'Malibu',
    'Traverse',
    'Trax',
    'Colorado',
    'Suburban',
    'Trailblazer',
    'Blazer',
    'Camaro',
    'Express',
    'Silverado HD',
    'Bolt EV',
    'Corvette',
    'Cruze',
    'Impala',
    'Spark',
  ],
  Honda: [
    'CR-V',
    'Civic',
    'Accord',
    'Pilot',
    'HR-V',
    'Odyssey',
    'Ridgeline',
    'Passport',
    'Civic Hatchback',
    'Accord Hybrid',
    'CR-V Hybrid',
    'Prologue',
  ],
  Nissan: [
    'Rogue',
    'Altima',
    'Sentra',
    'Frontier',
    'Pathfinder',
    'Murano',
    'Kicks',
    'Armada',
    'Titan',
    'Versa',
    'Leaf',
    'Maxima',
    'Rogue Sport',
    'Ariya',
  ],
  Hyundai: [
    'Tucson',
    'Elantra',
    'Santa Fe',
    'Palisade',
    'Sonata',
    'Kona',
    'Ioniq 5',
    'Venue',
    'Santa Cruz',
    'Accent',
    'Ioniq 6',
    'Palisade Hybrid',
  ],
  Kia: [
    'Sportage',
    'Telluride',
    'Forte',
    'Sorento',
    'Soul',
    'K5',
    'Seltos',
    'Carnival',
    'Niro',
    'EV6',
    'EV9',
    'K4',
    'Sorento Hybrid',
  ],
  Jeep: [
    'Wrangler',
    'Grand Cherokee',
    'Grand Cherokee L',
    'Compass',
    'Gladiator',
    'Cherokee',
    'Wagoneer',
    'Renegade',
    'Grand Wagoneer',
    'Wagoneer S',
    'Gladiator Mojave',
    'Cherokee Limited',
  ],
  Subaru: [
    'Outback',
    'Forester',
    'Crosstrek',
    'Ascent',
    'Impreza',
    'Legacy',
    'WRX',
    'Solterra',
    'BRZ',
    'Crosstrek Hybrid',
  ],
  GMC: ['Sierra', 'Sierra HD', 'Terrain', 'Acadia', 'Yukon', 'Canyon', 'Yukon XL', 'Hummer EV', 'Savana'],
  RAM: [
    '1500',
    '2500',
    '3500',
    'ProMaster 1500',
    'ProMaster 2500',
    'ProMaster 3500',
    'Promaster City',
  ],
  Tesla: ['Model Y', 'Model 3', 'Model X', 'Model S', 'Cybertruck'],
  Mazda: ['CX-5', 'CX-50', 'Mazda3', 'CX-30', 'CX-90', 'CX-9', 'MX-5', 'CX-70'],
  Volkswagen: ['Tiguan', 'Jetta', 'Atlas', 'Taos', 'Atlas Cross Sport', 'ID.4', 'Golf', 'Passat'],
  BMW: ['X3', 'X5', '330i', 'X1', '530i', 'X7', '430i', '230i'],
  'Mercedes-Benz': [
    'GLC-Class',
    'C-Class',
    'GLE-Class',
    'E-Class',
    'GLA-Class',
    'GLB-Class',
    'S-Class',
    'Sprinter',
  ],
  Lexus: ['RX', 'ES', 'NX', 'GX', 'TX', 'IS', 'UX', 'LX'],
  Dodge: ['Charger', 'Durango', 'Hornet', 'Challenger', 'Journey'],
  Audi: ['Q5', 'A4', 'Q3', 'A6', 'Q7', 'A3', 'Q8', 'A5'],
  Buick: ['Encore', 'Enclave', 'Encore GX', 'Envision', 'Envista'],
};

export const OTHER_MAKE = 'Other make';
export const OTHER_MODEL = 'Other model';

const PASSENGER_TYPES = new Set(['Passenger Car', 'Truck', 'Multipurpose Passenger Vehicle (MPV)']);

/** Name leftovers that can still arrive on a passenger vehicle-type row. */
const NON_PASSENGER_NAME =
  /\b(trailers?|chassis|cab[ -]?chassis|motorcycles?|atvs?|buses|motorhomes?)\b/i;

export function vehicleYears(now = new Date()): number[] {
  const latest = now.getFullYear() + 1;
  const length = latest - OLDEST_VEHICLE_YEAR + 1;
  return Array.from({ length }, (_, index) => latest - index);
}

export function yearBubbles(now = new Date()): number[] {
  return vehicleYears(now).slice(0, YEAR_BUBBLE_COUNT);
}

export function olderYears(now = new Date()): number[] {
  return vehicleYears(now).slice(YEAR_BUBBLE_COUNT);
}

/**
 * Curated models that NHTSA lists for this year, then alphabetical
 * size-mapped names, then any remaining names. Capped so the row stays short.
 */
export function modelBubbles(
  make: string,
  available: readonly string[],
  sizeMapped: ReadonlySet<string> = new Set(),
): string[] {
  const curated = (popularModels[make] ?? []).filter((model) => available.includes(model));
  const used = new Set(curated);
  const byName = (left: string, right: string) => left.localeCompare(right);
  const mapped = available
    .filter((model) => !used.has(model) && sizeMapped.has(`${make}\n${model}`))
    .sort(byName);
  const rest = available
    .filter((model) => !used.has(model) && !sizeMapped.has(`${make}\n${model}`))
    .sort(byName);
  return [...curated, ...mapped, ...rest].slice(0, MODEL_BUBBLE_COUNT);
}

/** Popular makes first, then the rest of the matches in list order. */
export function makesForQuery(query: string): string[] {
  const needle = query.trim().toLowerCase();
  const matches = vehicleMakes.filter((make) => !needle || make.toLowerCase().includes(needle));
  const popular = popularMakes.filter((make) => matches.includes(make));
  const rest = matches.filter((make) => !(popular as readonly string[]).includes(make));
  return [...popular, ...rest];
}

export interface VpicModelRow {
  Model_Name?: string;
  VehicleTypeName?: string;
}

/** Keep NHTSA model spellings. Drop non-passenger types and chassis/trailer names. */
export function selectPassengerModels(rows: readonly VpicModelRow[]): string[] {
  const names = new Set<string>();
  for (const row of rows) {
    const name = row.Model_Name?.trim();
    if (!name || NON_PASSENGER_NAME.test(name)) continue;
    if (row.VehicleTypeName && !PASSENGER_TYPES.has(row.VehicleTypeName)) continue;
    names.add(name);
  }
  return [...names].sort((a, b) => a.localeCompare(b));
}

export const PASSENGER_TYPE_SLUGS = ['car', 'truck', 'mpv'] as const;
