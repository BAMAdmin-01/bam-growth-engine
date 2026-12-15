import { describe, expect, it } from 'vitest';
import { lookupModelSize, resolveVehicleSize } from './model-size';
import { MODEL_SIZE_ROWS } from './model-size-rows';
import { classifyModel } from './model-size-rules';

const coveredMakes = [
  'Ford',
  'Chevrolet',
  'Toyota',
  'Honda',
  'Nissan',
  'Jeep',
  'Hyundai',
  'Kia',
  'RAM',
  'GMC',
  'Subaru',
  'Volkswagen',
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'Lexus',
  'Mazda',
  'Buick',
  'Cadillac',
  'Chrysler',
  'Dodge',
  'Tesla',
  'Volvo',
  'Acura',
  'Infiniti',
  'Lincoln',
  'Mitsubishi',
  'Porsche',
  'Land Rover',
  'Mini',
  'Genesis',
  'Jaguar',
  'Fiat',
  'Saturn',
  'Pontiac',
  'Mercury',
  'Hummer',
  'Suzuki',
  'Alfa Romeo',
  'Rivian',
] as const;

describe('model size map', () => {
  it('prices the configured truck and SUV rules', () => {
    expect(lookupModelSize('Ford', 'F-150', 2024)?.sizeId).toBe('truck');
    expect(lookupModelSize('Ford', 'F-250', 2020)?.sizeId).toBe('large_truck');
    expect(lookupModelSize('Chevrolet', 'Tahoe', 2022)?.sizeId).toBe('large_suv');
    expect(lookupModelSize('Honda', 'Odyssey', 2018)?.sizeId).toBe('minivan');
    expect(lookupModelSize('Toyota', 'Camry', 2003)?.sizeId).toBe('car');
    expect(lookupModelSize('Toyota', 'Camry', 2024)?.sizeId).toBe('car');
    expect(classifyModel('F-150', 'Truck', 'Ford', 2024).source).toBe('half-ton-rule');
    expect(classifyModel('F-250', 'Truck', 'Ford', 2024).source).toBe('hd-truck-rule');
  });

  it('keeps the Pacifica crossover and minivan generations apart', () => {
    expect(lookupModelSize('Chrysler', 'Pacifica', 2006)?.sizeId).toBe('suv');
    expect(lookupModelSize('Chrysler', 'Pacifica', 2024)?.sizeId).toBe('minivan');
  });

  it('marks a corrected class for review and trusts an unmapped pick', () => {
    expect(
      resolveVehicleSize({ make: 'Ford', model: 'F-150', year: 2024, sizeClassId: 'car' }),
    ).toMatchObject({ sizeClassId: 'car', sizeReview: true, mappedSizeClassId: 'truck' });
    expect(
      resolveVehicleSize({ make: 'Ford', model: 'F-150', year: 2024, sizeClassId: 'truck' }),
    ).toMatchObject({ sizeReview: false, sizeClassId: 'truck' });
    expect(
      resolveVehicleSize({ make: 'Aston Martin', model: 'DB11', year: 2020, sizeClassId: 'car' }),
    ).toMatchObject({ sizeReview: false, mappedSizeClassId: null, sizeClassId: 'car' });
  });

  it('covers every passenger model of the top 40 makes', () => {
    const makes = new Set(MODEL_SIZE_ROWS.map((row) => row.make));
    for (const make of coveredMakes) expect(makes.has(make)).toBe(true);
    const models = new Set(MODEL_SIZE_ROWS.map((row) => `${row.make}\t${row.model}`));
    expect(models.size).toBe(1304);
    expect(MODEL_SIZE_ROWS.every((row) => row.sizeId && row.source && row.confidence)).toBe(true);
    const judgment = MODEL_SIZE_ROWS.filter((row) => row.confidence === 'judgment');
    expect(judgment.some((row) => row.model === 'Telluride')).toBe(true);
    expect(judgment.some((row) => row.model === 'Grand Highlander')).toBe(true);
  });
});
