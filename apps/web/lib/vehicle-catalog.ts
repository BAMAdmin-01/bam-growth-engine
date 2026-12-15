import { vehicleMakes } from './vehicle-makes';

export { vehicleMakes };

/** Current model year plus one, back through 1990. */
export const OLDEST_VEHICLE_YEAR = 1990;

export const popularMakes = [
  'Toyota',
  'Honda',
  'Ford',
  'Chevrolet',
  'Kia',
  'Nissan',
  'Hyundai',
  'Jeep',
] as const;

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
