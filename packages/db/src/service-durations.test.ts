import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SIZE_CLASS_IDS } from '@bam/booking-core/quote';
import { services } from './offers';
import {
  realtimeWindowsForDuration,
  serviceDurationMatrix,
  serviceDurationMatrixCsv,
} from './service-durations';

describe('service duration matrix', () => {
  it('leaves every service and vehicle class blank until Bailey fills it', () => {
    expect(Object.keys(serviceDurationMatrix).sort()).toEqual(
      services.map((service) => service.slug).sort(),
    );
    for (const service of services) {
      for (const size of SIZE_CLASS_IDS) {
        const cell = serviceDurationMatrix[service.slug]?.[size];
        expect(cell).toEqual({
          minutes: null,
          technicianCount: null,
          bufferMinutes: null,
          status: 'needs_owner_input',
        });
        expect(realtimeWindowsForDuration(cell?.minutes ?? null)).toEqual([]);
      }
    }
    const csvPath = path.join(
      import.meta.dirname,
      '../../../docs/operations/service-duration-matrix.csv',
    );
    expect(readFileSync(csvPath, 'utf8')).toBe(serviceDurationMatrixCsv());
    expect(serviceDurationMatrixCsv()).not.toMatch(/\d/);
  });
});
