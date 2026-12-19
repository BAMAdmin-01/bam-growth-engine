import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { beforeAfterPairs } from './before-after-pairs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const imageDir = resolve(root, 'public/images/before-after');

describe('before and after pairs', () => {
  it('keeps five curated pairs and only those image files', () => {
    expect(beforeAfterPairs.map((pair) => pair.id)).toEqual([
      'silverado-01',
      'tacoma-02',
      'silverado-04',
      'tacoma-rear-seats',
      'tacoma-passenger-dash',
    ]);
    expect(beforeAfterPairs.map((pair) => pair.area)).toEqual([
      'Driver floor & pedals',
      'Center console',
      'Driver seat',
      'Rear seats & floor',
      'Passenger dash & floor',
    ]);
    expect(beforeAfterPairs.map((pair) => pair.tab)).toEqual([
      'Floor & pedals',
      'Center console',
      'Driver seat',
      'Rear seats',
      'Dash & passenger',
    ]);
    const blob = JSON.stringify(beforeAfterPairs);
    expect(blob).not.toMatch(/urable|job number|customer/i);
    const kept = new Set<string>();
    for (const pair of beforeAfterPairs) {
      expect(pair.service).toBe('Deluxe Interior');
      expect(existsSync(resolve(root, 'public', pair.before.src.slice(1)))).toBe(true);
      expect(existsSync(resolve(root, 'public', pair.after.src.slice(1)))).toBe(true);
      expect(pair.before.alt).toContain(pair.vehicle);
      expect(pair.before.alt).toContain(pair.area);
      kept.add(pair.before.src.split('/').pop() ?? '');
      kept.add(pair.after.src.split('/').pop() ?? '');
    }
    expect(readdirSync(imageDir).sort()).toEqual([...kept].sort());
    const source = readFileSync(resolve(root, 'content/before-after-pairs.ts'), 'utf8');
    expect(source).not.toMatch(/urable|job number/i);
  });
});
