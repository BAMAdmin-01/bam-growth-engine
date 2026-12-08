import { describe, expect, it } from 'vitest';
import { placeholderCheckoutAllowed, quoteSelection, type CatalogService } from './quote';

const full: CatalogService = {
  id: 'pkg',
  slug: 'essentials',
  name: 'Essentials',
  kind: 'package',
  summary: '',
  bookable: true,
  prices: { car: null, suv: null, truck: null, large_suv: null, large_truck: null, minivan: null },
};

const addon: CatalogService = {
  id: 'addon',
  slug: 'pet-hair',
  name: 'Pet hair',
  kind: 'addon',
  summary: '',
  bookable: true,
  prices: { car: null, suv: null, truck: null, large_suv: null, large_truck: null, minivan: null },
};

describe('quote', () => {
  it('does not invent a price when the catalog is empty', () => {
    const quote = quoteSelection({
      packageService: full,
      sizeClassId: 'car',
      addons: [addon],
      depositBasisPoints: null,
      placeholder: null,
    });
    expect(quote.subtotalCents).toBeNull();
    expect(quote.depositCents).toBeNull();
    expect(quote.purchasable).toBe(false);
    expect(quote.reasons).toContain('price_tbd');
  });

  it('uses a labeled placeholder deposit only when that flag is on', () => {
    const quote = quoteSelection({
      packageService: full,
      sizeClassId: 'suv',
      addons: [],
      depositBasisPoints: null,
      placeholder: { enabled: true, amountCents: 100 },
    });
    expect(quote.purchasable).toBe(true);
    expect(quote.placeholderDeposit).toBe(true);
    expect(quote.depositCents).toBe(100);
    expect(quote.subtotalCents).toBeNull();
  });

  it('sums fixture prices in integer cents and takes the deposit from policy', () => {
    const priced: CatalogService = {
      ...full,
      prices: {
        car: 10000,
        suv: 12000,
        truck: 12000,
        large_suv: 14000,
        large_truck: 14000,
        minivan: 16000,
      },
    };
    const pricedAddon: CatalogService = {
      ...addon,
      prices: {
        car: 2500,
        suv: 2500,
        truck: 2500,
        large_suv: 2500,
        large_truck: 2500,
        minivan: 2500,
      },
    };
    const quote = quoteSelection({
      packageService: priced,
      sizeClassId: 'car',
      addons: [pricedAddon],
      depositBasisPoints: 2500,
      placeholder: null,
    });
    expect(quote.subtotalCents).toBe(12500);
    expect(quote.depositCents).toBe(3125);
    expect(quote.placeholderDeposit).toBe(false);
  });

  it('refuses placeholder checkout in production', () => {
    expect(placeholderCheckoutAllowed({ production: true, allowFlag: true })).toBe(false);
    expect(placeholderCheckoutAllowed({ production: false, allowFlag: true })).toBe(true);
    expect(placeholderCheckoutAllowed({ production: false, allowFlag: false })).toBe(false);
  });
});
