import { describe, expect, it } from 'vitest';
import { inferSize } from './vehicle-size';

describe('vehicle size', () => {
  it('maps common models and leaves unknown models for a manual choice', () => {
    expect(inferSize('CR-V')).toBe('suv');
    expect(inferSize('Civic')).toBeNull();
    expect(inferSize('Odyssey')).toBe('minivan');
    expect(inferSize('F-150')).toBe('truck');
    expect(inferSize('F-250')).toBe('large_truck');
    expect(inferSize('Tahoe')).toBe('large_suv');
  });
});
