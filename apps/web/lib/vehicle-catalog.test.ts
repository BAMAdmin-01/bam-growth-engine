import { describe, expect, it } from 'vitest';
import { yearMakeModelTrim } from '@bam/booking-core';
import {
  MODEL_BUBBLE_COUNT,
  OLDEST_VEHICLE_YEAR,
  YEAR_BUBBLE_COUNT,
  makesForQuery,
  modelBubbles,
  olderYears,
  popularMakes,
  selectPassengerModels,
  vehicleMakes,
  vehicleYears,
  yearBubbles,
} from './vehicle-catalog';

describe('vehicle lists', () => {
  it('offers the current model year plus one back through 1990', () => {
    const years = vehicleYears(new Date('2026-12-15T12:00:00.000Z'));
    expect(years[0]).toBe(2027);
    expect(years.at(-1)).toBe(OLDEST_VEHICLE_YEAR);
    expect(years).toHaveLength(2027 - 1990 + 1);
    expect(years).toContain(1990);
  });

  it('keeps the public NHTSA passenger makes, with popular names pinned in search', () => {
    expect(vehicleMakes.length).toBeGreaterThan(340);
    expect(vehicleMakes).toContain('Toyota');
    expect(vehicleMakes).toContain('Land Rover');
    expect(vehicleMakes).toContain('BMW');
    expect(vehicleMakes).toContain('RAM');
    expect(vehicleMakes.join('\n')).not.toMatch(/Harley-Davidson/i);
    expect([...vehicleMakes].sort((a, b) => a.localeCompare(b))).toEqual([...vehicleMakes]);
    for (const make of popularMakes) expect(vehicleMakes).toContain(make);
    expect(makesForQuery('land rover')[0]).toBe('Land Rover');
    expect(makesForQuery('to')[0]).toBe('Toyota');
    expect(popularMakes.length).toBeGreaterThanOrEqual(16);
    expect(popularMakes.length).toBeLessThanOrEqual(20);
    expect(popularMakes[0]).toBe('Ford');
    expect(popularMakes).toContain('RAM');
  });

  it('shows recent year bubbles and fills model bubbles from the year list', () => {
    const bubbles = yearBubbles(new Date('2026-12-15T12:00:00.000Z'));
    expect(bubbles).toHaveLength(YEAR_BUBBLE_COUNT);
    expect(bubbles[0]).toBe(2027);
    expect(bubbles.at(-1)).toBe(2016);
    expect(olderYears(new Date('2026-12-15T12:00:00.000Z'))[0]).toBe(2015);
    const shown = modelBubbles(
      'Toyota',
      ['RAV4', 'Camry', 'Zebra'],
      new Set(['Toyota\nRAV4', 'Toyota\nCamry', 'Toyota\nZebra']),
    );
    expect(shown.slice(0, 2)).toEqual(['RAV4', 'Camry']);
    expect(shown).toContain('Zebra');
    expect(shown.length).toBeLessThanOrEqual(MODEL_BUBBLE_COUNT);
    const filled = modelBubbles('Unknown', ['Zebra', 'Alpha'], new Set(['Unknown\nAlpha']));
    expect(filled[0]).toBe('Alpha');
  });

  it('drops non-passenger models and keeps NHTSA spellings', () => {
    expect(
      selectPassengerModels([
        { Model_Name: 'F-150', VehicleTypeName: 'Truck' },
        { Model_Name: 'Sport Chassis', VehicleTypeName: 'Truck' },
        { Model_Name: 'Mustang', VehicleTypeName: 'Passenger Car' },
        { Model_Name: 'Express', VehicleTypeName: 'Bus' },
        { Model_Name: 'Silverado', VehicleTypeName: 'Incomplete Vehicle' },
        { Model_Name: 'Gold Wing', VehicleTypeName: 'Motorcycle' },
        { Model_Name: 'CR-V', VehicleTypeName: 'Multipurpose Passenger Vehicle (MPV)' },
        { Model_Name: 'Affordable Trailers', VehicleTypeName: 'Truck' },
      ]),
    ).toEqual(['CR-V', 'F-150', 'Mustang']);
  });

  it('composes the shop vehicle string beside the separate fields', () => {
    expect(yearMakeModelTrim({ year: 2020, make: 'Toyota', model: 'Camry', trim: 'SE' })).toBe(
      '2020 Toyota Camry SE',
    );
    expect(yearMakeModelTrim({ year: 1990, make: 'Honda', model: 'Civic', trim: '' })).toBe(
      '1990 Honda Civic',
    );
  });
});
