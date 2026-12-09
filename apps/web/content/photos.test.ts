import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { communityPhoto, comparisons, heroPhoto, teamPortrait } from './photos';

const images = resolve(dirname(fileURLToPath(import.meta.url)), '../public');

describe('curated photos', () => {
  it('keeps face photos as single swappable entries pending consent', () => {
    expect(teamPortrait.consent).toBe('pending');
    expect(communityPhoto.consent).toBe('pending');
    expect(heroPhoto.consent).toBeUndefined();
    expect(existsSync(resolve(images, teamPortrait.src.slice(1)))).toBe(true);
    expect(existsSync(resolve(images, communityPhoto.src.slice(1)))).toBe(true);
  });

  it('leads the slider with the pet hair pair and stores every file', () => {
    expect(comparisons[0]?.id).toBe('ba-04-pet-hair');
    for (const pair of comparisons) {
      expect(existsSync(resolve(images, pair.before.src.slice(1)))).toBe(true);
      expect(existsSync(resolve(images, pair.after.src.slice(1)))).toBe(true);
    }
  });
});
