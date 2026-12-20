import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { communityPhoto, comparisons, heroPhoto, teamPortrait, visitPhotos } from './photos';

const images = resolve(dirname(fileURLToPath(import.meta.url)), '../public');

describe('curated photos', () => {
  it('keeps the approved crew and community photos on file', () => {
    expect(existsSync(resolve(images, teamPortrait.src.slice(1)))).toBe(true);
    expect(existsSync(resolve(images, communityPhoto.src.slice(1)))).toBe(true);
    expect(existsSync(resolve(images, heroPhoto.src.slice(1)))).toBe(true);
    expect(visitPhotos.length).toBeGreaterThanOrEqual(6);
    expect(visitPhotos.length).toBeLessThanOrEqual(8);
    for (const photo of visitPhotos) {
      expect(existsSync(resolve(images, photo.src.slice(1)))).toBe(true);
      expect(photo.alt).not.toMatch(/\d{3}[-.\s]?\d{3}[-.\s]?\d{4}|plate|address/i);
    }
  });

  it('leads the slider with the pet hair pair and stores every file', () => {
    expect(comparisons[0]?.id).toBe('ba-04-pet-hair');
    for (const pair of comparisons) {
      expect(existsSync(resolve(images, pair.before.src.slice(1)))).toBe(true);
      expect(existsSync(resolve(images, pair.after.src.slice(1)))).toBe(true);
    }
  });
});
