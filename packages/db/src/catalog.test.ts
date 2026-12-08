import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { cityPages, plans, serviceAreaZips, services, sizeClasses } from './catalog';

const seed = readFileSync(
  path.join(import.meta.dirname, '../../../supabase/migrations/20261208120300_seed.sql'),
  'utf8',
);

describe('placeholder catalog', () => {
  it('does not invent prices', () => {
    for (const service of services) {
      expect(Object.values(service.prices).every((price) => price === null)).toBe(true);
      expect(seed).toContain(service.id);
      expect(seed).toContain(service.slug);
    }
    for (const plan of plans) {
      expect(plan.amountCents).toBeNull();
      expect(plan.active).toBe(false);
      expect(seed).toContain(plan.slug);
    }
  });

  it('marks every demo ZIP unconfirmed and keeps the city pages in the seed', () => {
    expect(serviceAreaZips.length).toBeGreaterThan(0);
    for (const area of serviceAreaZips) {
      expect(area.confirmed).toBe(false);
      expect(seed).toContain(area.zip);
    }
    for (const city of cityPages) {
      expect(city.offeringConfirmed).toBe(false);
    }
    expect(sizeClasses.map((size) => size.id)).toEqual(['car', 'suv', 'large_suv', 'xl']);
  });
});
