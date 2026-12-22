import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { services } from '../../db/src/offers';
import {
  conditionAssessmentProperties,
  conditionChoices,
  conditionPrompt,
  petHairDeclineNotice,
  petHairNote,
  recommendationIntro,
  recommendForConditions,
  replacesPopularDefault,
  showPetHairDecline,
  whyThisFitsLabel,
  type VehicleConditions,
} from './recommend';

const none: VehicleConditions = {
  routine: false,
  heavySoil: false,
  paint: false,
  petHair: false,
};

function offer(slug: string) {
  const found = services.find((item) => item.slug === slug);
  if (!found) throw new Error(`missing catalog service ${slug}`);
  return found;
}

function textOf(slugs: string[]): string {
  return slugs.map((slug) => offer(slug).summary).join(' ');
}

describe('condition recommendations', () => {
  it('sends routine upkeep to Essentials services, with catalog prices and no polish', () => {
    const result = recommendForConditions({ ...none, routine: true }, services);
    expect(result.tier).toBe('essentials');
    expect(result.primarySlug).toBe('essentials');
    expect(result.serviceSlugs).toEqual(['essentials', 'interior', 'exterior']);
    expect(result.machinePolish).toBe(false);
    expect(result.addonSlugs).toEqual([]);
    expect(offer('essentials').name).toBe('Essentials Detail');
    expect(offer('essentials').prices.car).toBe(24900);
    expect(offer('interior').name).toBe('Essentials Interior');
    expect(offer('interior').prices.car).toBe(17900);
    expect(offer('exterior').name).toBe('Deluxe Exterior');
    expect(offer('exterior').prices.car).toBe(19900);
    for (const slug of result.serviceSlugs) {
      expect(result.whyBySlug[slug]).toBe(offer(slug).summary);
      expect(offer(slug).inclusions.join(' ')).not.toMatch(/machine polish/i);
    }
    expect(textOf(result.serviceSlugs)).not.toMatch(/\$\d/);
  });

  it('sends heavy soil and stains to Deluxe, and does not claim machine polish', () => {
    const result = recommendForConditions({ ...none, heavySoil: true }, services);
    expect(result.tier).toBe('deluxe');
    expect(result.primarySlug).toBe('deluxe');
    expect(result.serviceSlugs).toEqual(['deluxe', 'interior-deluxe']);
    expect(result.machinePolish).toBe(false);
    expect(offer('deluxe').name).toBe('Deluxe Detail');
    expect(offer('deluxe').prices.car).toBe(31900);
    expect(offer('deluxe').summary).toMatch(/Machine polishing is not included/);
    expect(offer('deluxe').inclusions.join(' ')).not.toMatch(/machine polish/i);
    expect(offer('interior-deluxe').name).toBe('Deluxe Interior');
    expect(offer('interior-deluxe').prices.car).toBe(24900);
    expect(offer('interior-deluxe').inclusions.join(' ')).not.toMatch(/machine polish/i);
    expect(result.whyBySlug.deluxe).toBe(offer('deluxe').summary);
    expect(result.whyBySlug['interior-deluxe']).toBe(offer('interior-deluxe').summary);
  });

  it('sends swirls and dull paint to BAM, with machine-applied wax on BAM Detail', () => {
    const result = recommendForConditions({ ...none, paint: true }, services);
    expect(result.tier).toBe('bam');
    expect(result.primarySlug).toBe('bam-detail');
    expect(result.serviceSlugs).toEqual(['bam-detail', 'bam-exterior']);
    expect(result.machinePolish).toBe(false);
    expect(offer('bam-detail').name).toBe('BAM Detail');
    expect(offer('bam-detail').prices.car).toBe(44900);
    expect(offer('bam-detail').inclusions).toContain('Machine-applied wax');
    expect(offer('bam-detail').inclusions.join(' ')).not.toMatch(/machine polish|paint enhancement/i);
    expect(offer('bam-detail').summary).not.toMatch(/machine polish|40°F/i);
    expect(offer('bam-exterior').name).toBe('BAM Exterior');
    expect(offer('bam-exterior').prices.car).toBe(39900);
    expect(offer('bam-exterior').inclusions.join(' ')).toMatch(/Single-step machine polish/);
    expect(offer('bam-exterior').summary).toMatch(/40°F/);
    for (const slug of result.serviceSlugs) {
      expect(result.whyBySlug[slug]).toBe(offer(slug).summary);
    }
  });

  it('lets paint restoration outrank heavy soil, and heavy soil outrank routine upkeep', () => {
    const paintAndSoil = recommendForConditions(
      { ...none, paint: true, heavySoil: true, routine: true },
      services,
    );
    expect(paintAndSoil.tier).toBe('bam');
    expect(paintAndSoil.serviceSlugs).not.toContain('deluxe');
    const soilAndRoutine = recommendForConditions(
      { ...none, heavySoil: true, routine: true },
      services,
    );
    expect(soilAndRoutine.tier).toBe('deluxe');
    expect(soilAndRoutine.serviceSlugs).not.toContain('essentials');
  });

  it('recommends the catalog pet hair add-on and does not invent a price', () => {
    const result = recommendForConditions({ ...none, petHair: true }, services);
    expect(result.tier).toBeNull();
    expect(result.serviceSlugs).toEqual([]);
    expect(result.addonSlugs).toEqual(['pet-hair']);
    expect(result.whyBySlug['pet-hair']).toBe(offer('pet-hair').summary);
    expect(offer('pet-hair').name).toBe('Pet Hair Removal');
    expect(offer('pet-hair').prices.car).toBe(5000);
    expect(offer('pet-hair').prices.suv).toBe(5000);
    expect(JSON.stringify(result)).not.toMatch(/\$|5000|25/);
    const withRoutine = recommendForConditions({ ...none, routine: true, petHair: true }, services);
    expect(withRoutine.serviceSlugs).toEqual(['essentials', 'interior', 'exterior']);
    expect(withRoutine.addonSlugs).toEqual(['pet-hair']);
  });

  it('recommends nothing when the condition step is skipped', () => {
    const result = recommendForConditions(none, services);
    expect(result.tier).toBeNull();
    expect(result.serviceSlugs).toEqual([]);
    expect(result.addonSlugs).toEqual([]);
    expect(result.machinePolish).toBe(false);
    const missing = recommendForConditions({ ...none, routine: true, petHair: true }, []);
    expect(missing.serviceSlugs).toEqual([]);
    expect(missing.addonSlugs).toEqual([]);
  });

  it('keeps customer wording on services and off unapproved prices', () => {
    const customer = [
      conditionPrompt,
      recommendationIntro,
      petHairNote,
      whyThisFitsLabel,
      ...conditionChoices.flatMap((choice) => [choice.label, choice.detail]),
      ...services.map((item) => item.summary),
    ].join(' ');
    expect(petHairDeclineNotice).toBe(
      'Specialized pet hair removal is not included and residual pet hair may remain.',
    );
    expect(showPetHairDecline({ reported: true, declined: true })).toBe(true);
    expect(showPetHairDecline({ reported: true, declined: false })).toBe(false);
    expect(showPetHairDecline({ reported: false, declined: true })).toBe(false);
    expect(customer.toLowerCase()).not.toMatch(/\bpackages?\b/);
    expect(petHairDeclineNotice.toLowerCase()).not.toMatch(/\bpackages?\b/);
    const source = readFileSync(new URL('./recommend.ts', import.meta.url), 'utf8');
    expect(source.toLowerCase()).not.toMatch(/\bpackages?\b/);
    expect(source).not.toMatch(/\$\d/);
  });

  it('builds a staging-safe assessment payload with no contact fields', () => {
    const recommendation = recommendForConditions(
      { routine: false, heavySoil: false, paint: true, petHair: true },
      services,
    );
    const properties = conditionAssessmentProperties({
      conditions: { routine: false, heavySoil: false, paint: true, petHair: true },
      recommendation,
      selectedServiceSlug: 'bam-detail',
    });
    expect(properties).toEqual({
      skipped: false,
      conditions: 'paint,pet_hair',
      recommended_service: 'bam-detail',
      recommended_addon: 'pet-hair',
      selected_service: 'bam-detail',
    });
    expect(JSON.stringify(properties)).not.toMatch(/@|\$|phone|address|email/i);
    const skipped = conditionAssessmentProperties({
      conditions: none,
      recommendation: recommendForConditions(none, services),
      selectedServiceSlug: 'interior',
    });
    expect(skipped.skipped).toBe(true);
    expect(skipped.conditions).toBe('');
    expect(skipped.recommended_service).toBe('');
  });

  it('keeps Deluxe Detail selected unless the recommendation is interior only', () => {
    for (const conditions of [
      { routine: true, heavySoil: false, paint: false, petHair: false },
      { routine: false, heavySoil: true, paint: false, petHair: false },
      { routine: false, heavySoil: false, paint: true, petHair: false },
      none,
    ]) {
      expect(replacesPopularDefault(recommendForConditions(conditions, services))).toBe(false);
    }
    expect(
      replacesPopularDefault({
        tier: null,
        primarySlug: 'interior',
        serviceSlugs: ['interior'],
        addonSlugs: [],
        whyBySlug: {},
        machinePolish: false,
      }),
    ).toBe(true);
  });
});
