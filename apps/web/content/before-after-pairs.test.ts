import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { beforeAfterPairs, fullDetailingBeforeAfterPairs } from './before-after-pairs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const imageDir = resolve(root, 'public/images/before-after');

describe('before and after pairs', () => {
  it('keeps three homepage pairs and their image files', () => {
    expect(beforeAfterPairs.map((pair) => pair.id)).toEqual([
      'tacoma-passenger-dash',
      'tacoma-rear-seats',
      'silverado-04',
    ]);
    expect(beforeAfterPairs.map((pair) => pair.area)).toEqual([
      'Passenger dash & floor',
      'Rear seats & floor',
      'Driver seat',
    ]);
    expect(beforeAfterPairs.map((pair) => pair.tab)).toEqual([
      'Dash & passenger',
      'Rear seats',
      'Driver seat',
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
    const files = readdirSync(imageDir);
    for (const file of kept) expect(files).toContain(file);
    const source = readFileSync(resolve(root, 'content/before-after-pairs.ts'), 'utf8');
    expect(source).not.toMatch(/urable|job number/i);
  });

  it('leads the Full Detailing page with the new interior pairs and keeps the homepage pairs', () => {
    expect(fullDetailingBeforeAfterPairs.map((pair) => pair.id)).toEqual([
      'range-rover-interior',
      'subaru-footwell',
      'tacoma-passenger-dash',
      'tacoma-rear-seats',
      'silverado-04',
    ]);
    const rangeRover = fullDetailingBeforeAfterPairs[0];
    const subaru = fullDetailingBeforeAfterPairs[1];
    expect(rangeRover?.service).toBeNull();
    expect(subaru?.service).toBeNull();
    expect(existsSync(resolve(root, 'public', rangeRover?.before.src.slice(1) ?? ''))).toBe(true);
    expect(existsSync(resolve(root, 'public', rangeRover?.after.src.slice(1) ?? ''))).toBe(true);
    expect(existsSync(resolve(root, 'public', subaru?.before.src.slice(1) ?? ''))).toBe(true);
    expect(existsSync(resolve(root, 'public', subaru?.after.src.slice(1) ?? ''))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/range-rover-interior-before.jpg'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/range-rover-interior-after.jpg'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/subaru-footwell-before.jpg'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/subaru-footwell-after.jpg'))).toBe(true);
  });
});
