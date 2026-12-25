import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  bmwSteeringWheelPhoto,
  communityPhoto,
  comparisons,
  foamCannonBmwPhoto,
  heroPhoto,
  matWashTablePhoto,
  teamPortrait,
  vanRearSetupPhoto,
  visitPhotos,
  wheelFoamLowAnglePhoto,
  wheelFoamVanRigPhoto,
} from './photos';

const images = resolve(dirname(fileURLToPath(import.meta.url)), '../public');

describe('curated photos', () => {
  it('keeps the approved crew and community photos on file', () => {
    expect(existsSync(resolve(images, teamPortrait.src.slice(1)))).toBe(true);
    expect(existsSync(resolve(images, communityPhoto.src.slice(1)))).toBe(true);
    expect(existsSync(resolve(images, heroPhoto.src.slice(1)))).toBe(true);
    for (const photo of [
      vanRearSetupPhoto,
      matWashTablePhoto,
      foamCannonBmwPhoto,
      bmwSteeringWheelPhoto,
      wheelFoamVanRigPhoto,
      wheelFoamLowAnglePhoto,
    ]) {
      expect(existsSync(resolve(images, photo.webp!.slice(1)))).toBe(true);
      expect(existsSync(resolve(images, photo.jpg!.slice(1)))).toBe(true);
    }
    expect(visitPhotos).toHaveLength(10);
    expect(visitPhotos.some((photo) => photo.src.includes('ghl-11'))).toBe(false);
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
