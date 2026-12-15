import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SIZE_CLASS_IDS } from '@bam/booking-core/quote';
import { services } from './offers';
import {
  realtimeWindowsForDuration,
  serviceDurationMatrix,
  serviceDurationMatrixCsv,
  visitDurationMinutes,
} from './service-durations';

describe('service duration matrix', () => {
  it('uses the Urable working defaults and leaves pet hair unset', () => {
    expect(Object.keys(serviceDurationMatrix).sort()).toEqual(
      services.map((service) => service.slug).sort(),
    );
    expect(serviceDurationMatrix.essentials?.car).toMatchObject({
      minutes: 160,
      status: 'working_default',
      source: 'urable-discovery-2026-12-15',
    });
    expect(serviceDurationMatrix.essentials?.suv?.minutes).toBe(180);
    expect(serviceDurationMatrix['bam-detail']?.car?.minutes).toBe(300);
    expect(serviceDurationMatrix.interior?.truck?.minutes).toBe(150);
    expect(serviceDurationMatrix.interior?.large_suv?.minutes).toBe(180);
    expect(serviceDurationMatrix.interior?.large_truck?.minutes).toBe(150);
    expect(serviceDurationMatrix['pet-hair']?.car).toMatchObject({
      minutes: null,
      status: 'needs_owner_input',
    });
    expect(serviceDurationMatrix['leather-conditioning']?.car?.minutes).toBeNull();
    expect(serviceDurationMatrix['headlight-restoration']?.car?.minutes).toBe(0);
    for (const size of SIZE_CLASS_IDS) {
      expect(realtimeWindowsForDuration(serviceDurationMatrix.deluxe?.[size]?.minutes ?? null)).toEqual(
        [],
      );
    }
    const visit = visitDurationMinutes([
      { serviceSlug: 'bam-detail', sizeId: 'car', addonSlugs: ['pet-hair', 'ceramic-sealant'] },
      { serviceSlug: 'interior', sizeId: 'suv', addonSlugs: [] },
    ]);
    expect(visit.minutes).toBe(300 + 30 + 120);
    expect(visit.petHairUnspecified).toBe(true);
    const csvPath = path.join(
      import.meta.dirname,
      '../../../docs/operations/service-duration-matrix.csv',
    );
    expect(readFileSync(csvPath, 'utf8')).toBe(serviceDurationMatrixCsv());
  });
});
