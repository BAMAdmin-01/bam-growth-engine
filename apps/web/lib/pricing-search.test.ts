import { describe, expect, it } from 'vitest';
import { lookupModelSize } from '@bam/booking-core';
import {
  bookHref,
  choiceFromHit,
  parseVehicleQuery,
  priceCaption,
  searchVehicles,
} from './pricing-search';

describe('pricing search', () => {
  it('reads a year and finds the verified BMW X5 size', () => {
    expect(parseVehicleQuery('2022 BMW X5')).toEqual({ year: 2022, text: 'BMW X5' });
    const hits = searchVehicles('2022 BMW X5');
    expect(hits[0]).toMatchObject({
      year: 2022,
      make: 'BMW',
      model: 'X5',
      sizeId: 'suv',
      label: '2022 BMW X5',
    });
    expect(lookupModelSize('BMW', 'X5', 2022)?.sizeId).toBe('suv');
    const choice = choiceFromHit(hits[0]!);
    expect(choice?.sizeId).toBe('suv');
    expect(priceCaption(choice)).toBe('for your 2022 BMW X5');
    expect(bookHref('deluxe', choice)).toBe(
      '/book?service=deluxe&size=suv&year=2022&make=BMW&model=X5',
    );
  });

  it('finds a Ford F-150 as a truck from the booking catalog', () => {
    const hits = searchVehicles('Ford F-150');
    expect(hits.some((hit) => hit.make === 'Ford' && hit.model === 'F-150' && hit.sizeId === 'truck')).toBe(
      true,
    );
  });
});
