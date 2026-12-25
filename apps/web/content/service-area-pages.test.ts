import { describe, expect, it } from 'vitest';
import { travelConfig } from '@bam/db/catalog';

const serviceAreaZips = travelConfig.zips ?? [];
import { serviceAreaPages } from './service-area-pages';

describe('service area pages', () => {
  it('covers every audited community and the named Lexington neighborhoods', () => {
    expect(serviceAreaZips).toHaveLength(67);
    const communities = new Set(serviceAreaZips.map((row) => row.community));
    for (const community of communities) {
      expect(serviceAreaPages.some((page) => page.name === community && page.kind === 'city')).toBe(
        true,
      );
    }
    expect(serviceAreaPages[0]?.name).toBe('Lexington');
    expect(serviceAreaPages[1]?.name).toBe('Chevy Chase');
    const cities = serviceAreaPages.filter((page) => page.kind === 'city' && page.name !== 'Lexington');
    const miles = cities.map((page) => page.miles ?? 0);
    expect(miles).toEqual([...miles].sort((a, b) => a - b));
    expect(new Set(serviceAreaPages.map((page) => page.slug)).size).toBe(serviceAreaPages.length);
    expect(serviceAreaPages.find((page) => page.slug === 'lexington-ky')?.feeLabel).toMatch(
      /Travel is included|ZIP/,
    );
  });
});
