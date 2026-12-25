import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SIZE_CLASS_IDS } from '@bam/booking-core/quote';
import { services } from './offers';
import {
  realtimeWindowsForDuration,
  serviceDurationMatrix,
  serviceDurationMatrixCsv,
  serviceDurationLabel,
  visitDurationMinutes,
} from './service-durations';

describe('service duration matrix', () => {
  it('uses the Urable working defaults and Bailey’s 30-minute add-ons', () => {
    expect(Object.keys(serviceDurationMatrix).sort()).toEqual(
      services.map((service) => service.slug).sort(),
    );
    expect(serviceDurationMatrix.essentials?.car).toMatchObject({
      minutes: 180,
      status: 'working_default',
      source: 'urable-discovery-2026-12-15',
    });
    expect(serviceDurationMatrix.essentials?.suv?.minutes).toBe(180);
    expect(serviceDurationMatrix.deluxe?.car?.minutes).toBe(210);
    expect(serviceDurationMatrix['bam-detail']?.car?.minutes).toBe(300);
    expect(serviceDurationMatrix.interior?.truck?.minutes).toBe(150);
    expect(serviceDurationMatrix.interior?.large_suv?.minutes).toBe(180);
    expect(serviceDurationMatrix.interior?.large_truck?.minutes).toBe(150);
    expect(serviceDurationMatrix['pet-hair']?.car).toMatchObject({
      minutes: 30,
      status: 'working_default',
      source: 'bailey-2026-12-15',
    });
    expect(serviceDurationMatrix['leather-conditioning']?.suv?.minutes).toBe(30);
    expect(serviceDurationMatrix['headlight-restoration']?.car?.minutes).toBe(45);
    expect(serviceDurationLabel('essentials', 'car')).toBe('3 hr');
    expect(serviceDurationLabel('essentials', 'suv')).toBe('3 hr');
    expect(serviceDurationLabel('deluxe')).toBe('3.5 hr');
    expect(serviceDurationLabel('interior')).toBe('2 hr–3 hr');
    expect(serviceDurationLabel('interior-deluxe')).toBe('3 hr–4 hr');
    for (const size of SIZE_CLASS_IDS) {
      expect(realtimeWindowsForDuration(serviceDurationMatrix.deluxe?.[size]?.minutes ?? null)).toEqual(
        [],
      );
    }
    const visit = visitDurationMinutes([
      { serviceSlug: 'bam-detail', sizeId: 'car', addonSlugs: ['pet-hair', 'ceramic-sealant'] },
      { serviceSlug: 'interior', sizeId: 'suv', addonSlugs: ['leather-conditioning'] },
    ]);
    expect(visit.minutes).toBe(300 + 30 + 30 + 120 + 30);
    expect(visit.petHairUnspecified).toBe(false);
    const csvPath = path.join(
      import.meta.dirname,
      '../../../docs/operations/service-duration-matrix.csv',
    );
    expect(readFileSync(csvPath, 'utf8')).toBe(serviceDurationMatrixCsv());
  });
});
