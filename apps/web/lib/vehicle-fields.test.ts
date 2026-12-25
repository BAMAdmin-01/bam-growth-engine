import { describe, expect, it } from 'vitest';
import { vehicleStepFields } from './vehicle-fields';

describe('vehicle step fields', () => {
  it('keeps year, make, and model required and trim optional', () => {
    const required = vehicleStepFields.filter((field) => field.required).map((field) => field.id);
    expect(required).toEqual(['year', 'make', 'model', 'size']);
    expect(vehicleStepFields.find((field) => field.id === 'trim')?.required).toBe(false);
    expect(vehicleStepFields.find((field) => field.id === 'make')?.control).toMatch(/Other make/);
    expect(vehicleStepFields.find((field) => field.id === 'model')?.control).toMatch(/Other model/);
    expect(vehicleStepFields.map((field) => field.id)).not.toContain('color');
    expect(vehicleStepFields.map((field) => field.id)).not.toContain('vin');
  });
});
