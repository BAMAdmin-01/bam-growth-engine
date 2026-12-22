import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  pricingChoiceKey,
  pricingTabKey,
  readPricingChoice,
  readPricingTab,
  writePricingChoice,
  writePricingTab,
} from './pricing-session';

const memory = new Map<string, string>();

beforeEach(() => {
  memory.clear();
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => {
        memory.set(key, value);
      },
      removeItem: (key: string) => {
        memory.delete(key);
      },
      clear: () => memory.clear(),
    },
  });
});

afterEach(() => {
  memory.clear();
});

describe('pricing session', () => {
  it('round-trips a vehicle choice and category tab', () => {
    writePricingChoice({
      year: 2022,
      make: 'BMW',
      model: 'X5',
      sizeId: 'suv',
      label: '2022 BMW X5',
    });
    writePricingTab('interior');
    expect(readPricingChoice()).toEqual({
      year: 2022,
      make: 'BMW',
      model: 'X5',
      sizeId: 'suv',
      label: '2022 BMW X5',
    });
    expect(readPricingTab()).toBe('interior');
  });

  it('clears a choice and ignores bad storage', () => {
    writePricingChoice(null);
    expect(sessionStorage.getItem(pricingChoiceKey)).toBeNull();
    sessionStorage.setItem(pricingChoiceKey, '{');
    sessionStorage.setItem(pricingTabKey, 'nope');
    expect(readPricingChoice()).toBeNull();
    expect(readPricingTab()).toBe('full');
  });
});
