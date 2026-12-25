import { describe, expect, it } from 'vitest';
import { choiceFromSize } from './pricing-search';
import {
  fullDetailingHelperText,
  pricingHelperText,
  standaloneStartingCents,
} from './pricing-helper';

describe('pricing helper text', () => {
  it('pluralizes each vehicle size and uses the catalog standalone start price', () => {
    expect(standaloneStartingCents('car')).toBe(17900);
    expect(standaloneStartingCents('suv')).toBe(19900);
    expect(standaloneStartingCents('truck')).toBe(19900);
    expect(standaloneStartingCents('large_suv')).toBe(22900);
    expect(standaloneStartingCents('large_truck')).toBe(22900);
    expect(standaloneStartingCents('minivan')).toBe(24900);
    expect(pricingHelperText(null)).toBe(
      'Prices shown are for cars. Standalone services start at $179.',
    );
    expect(pricingHelperText(choiceFromSize('suv'))).toBe(
      'Prices shown are for SUVs. Standalone services start at $199.',
    );
    expect(pricingHelperText(choiceFromSize('truck'))).toBe(
      'Prices shown are for trucks. Standalone services start at $199.',
    );
    expect(pricingHelperText(choiceFromSize('large_suv'))).toBe(
      'Prices shown are for large SUVs. Standalone services start at $229.',
    );
    expect(pricingHelperText(choiceFromSize('large_truck'))).toBe(
      'Prices shown are for large trucks. Standalone services start at $229.',
    );
    expect(pricingHelperText(choiceFromSize('minivan'))).toBe(
      'Prices shown are for minivans. Standalone services start at $249.',
    );
  });

  it('uses the Essentials Detail catalog price for full detailing helper text', () => {
    expect(fullDetailingHelperText(null)).toBe(
      'Prices shown are for cars. Full detailing starts at $249.',
    );
    expect(fullDetailingHelperText(choiceFromSize('suv'))).toBe(
      'Prices shown are for SUVs. Full detailing starts at $269.',
    );
    expect(fullDetailingHelperText(choiceFromSize('minivan'))).toBe(
      'Prices shown are for minivans. Full detailing starts at $299.',
    );
  });
});
