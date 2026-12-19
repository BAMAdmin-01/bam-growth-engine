import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { beforeAfterPairs } from './before-after-pairs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

describe('before and after pairs', () => {
  it('keeps twelve same-angle pairs and stores every file', () => {
    expect(beforeAfterPairs).toHaveLength(12);
    expect(beforeAfterPairs.filter((pair) => pair.vehicleId === '2018-chevrolet-silverado')).toHaveLength(6);
    expect(beforeAfterPairs.filter((pair) => pair.vehicleId === '2023-toyota-tacoma')).toHaveLength(6);
    const blob = JSON.stringify(beforeAfterPairs);
    expect(blob).not.toMatch(/urable|job number|customer/i);
    for (const pair of beforeAfterPairs) {
      expect(pair.service).toBe('Deluxe Interior');
      expect(existsSync(resolve(root, 'public', pair.before.src.slice(1)))).toBe(true);
      expect(existsSync(resolve(root, 'public', pair.after.src.slice(1)))).toBe(true);
      expect(pair.before.alt).toContain(pair.vehicle);
      expect(pair.before.alt).toContain(pair.area);
    }
    const source = readFileSync(resolve(root, 'content/before-after-pairs.ts'), 'utf8');
    expect(source).not.toMatch(/urable|job number/i);
  });
});
