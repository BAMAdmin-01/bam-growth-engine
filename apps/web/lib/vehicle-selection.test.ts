import { describe, expect, it } from 'vitest';
import {
  chooseListedMake,
  chooseYear,
  reconcileLoadedModels,
  type VehicleChoice,
} from './vehicle-selection';

const base: VehicleChoice = {
  year: 2024,
  make: 'Toyota',
  makeIsOther: false,
  model: 'Camry',
  modelIsOther: false,
  sizeId: 'car',
  showSizes: false,
};

describe('vehicle selection', () => {
  it('keeps a listed make and clears the previous model', () => {
    expect(chooseListedMake(base, 'Honda')).toMatchObject({
      make: 'Honda',
      makeIsOther: false,
      model: '',
      sizeId: null,
    });
  });

  it('keeps the make when the year changes', () => {
    expect(chooseYear(base, 2010)).toMatchObject({
      year: 2010,
      make: 'Toyota',
      model: 'Camry',
      sizeId: 'car',
    });
  });

  it('clears a listed model only when the new year does not offer it', () => {
    expect(reconcileLoadedModels(base, ['Camry', 'Corolla'])).toBe(base);
    expect(reconcileLoadedModels(base, ['Corolla'])).toMatchObject({
      make: 'Toyota',
      model: '',
      sizeId: null,
    });
  });

  it('keeps a typed Other model across a model-list refresh', () => {
    const typed = { ...base, model: 'DMC-12', modelIsOther: true, makeIsOther: true };
    expect(reconcileLoadedModels(typed, [])).toBe(typed);
  });
});
