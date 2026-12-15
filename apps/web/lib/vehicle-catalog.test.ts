import { describe, expect, it } from 'vitest';
import { yearMakeModelTrim } from '@bam/booking-core';
import {
  OLDEST_VEHICLE_YEAR,
  makesForQuery,
  popularMakes,
  selectPassengerModels,
  vehicleMakes,
  vehicleYears,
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
