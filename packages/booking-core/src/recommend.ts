/**
 * Condition → service recommendation.
 * Reasons are the catalog summaries passed in. This module does not set prices.
 */

export const conditionChoices = [
  { id: 'routine', label: 'Routine upkeep', detail: 'Light dirt' },
  { id: 'heavySoil', label: 'Heavy soil or stains', detail: 'Spills or a deep interior refresh' },
  { id: 'paint', label: 'Swirls or dull paint', detail: 'Gloss or polish restoration' },
  { id: 'petHair', label: 'Pet hair', detail: 'Add-on' },
] as const;

export type ConditionChoiceId = (typeof conditionChoices)[number]['id'];

export const conditionPrompt = 'Optional. What does the vehicle need?';
export const recommendationIntro =
  'These services fit what you described. Any other service is still available.';
export const petHairNote = 'Pet hair removal is an add-on on the next step.';
export const whyThisFitsLabel = 'Why this fits';
export const petHairDeclineNotice =
  'Specialized pet hair removal is not included and residual pet hair may remain.';

export function showPetHairDecline(input: { reported: boolean; declined: boolean }): boolean {
  return input.reported && input.declined;
}

export interface VehicleConditions {
  routine: boolean;
  heavySoil: boolean;
  paint: boolean;
  petHair: boolean;
}

export interface RecommendableService {
  slug: string;
  name: string;
  kind: string;
  bookable: boolean;
  summary: string;
  inclusions: readonly string[];
}

const tierServices = {
  essentials: ['essentials', 'interior', 'exterior'],
  deluxe: ['deluxe', 'interior-deluxe'],
  bam: ['bam-detail', 'bam-exterior'],
} as const;

const primaryByTier = {
  essentials: 'essentials',
  deluxe: 'deluxe',
  bam: 'bam-detail',
} as const;

export type RecommendationTier = keyof typeof tierServices;

export interface ConditionRecommendation {
  tier: RecommendationTier | null;
  primarySlug: string | null;
  serviceSlugs: string[];
  addonSlugs: string[];
  whyBySlug: Record<string, string>;
  machinePolish: boolean;
}

const PET_HAIR_SLUG = 'pet-hair';

function includesMachinePolish(service: RecommendableService | undefined): boolean {
  return (service?.inclusions ?? []).some((line) => /machine polish/i.test(line));
}

export function recommendForConditions(
  conditions: VehicleConditions,
  catalog: readonly RecommendableService[],
): ConditionRecommendation {
  const bySlug = new Map(catalog.filter((item) => item.bookable).map((item) => [item.slug, item]));
  const tier: RecommendationTier | null = conditions.paint
    ? 'bam'
    : conditions.heavySoil
      ? 'deluxe'
      : conditions.routine
        ? 'essentials'
        : null;
  const serviceSlugs = tier ? tierServices[tier].filter((slug) => bySlug.has(slug)) : [];
  const whyBySlug: Record<string, string> = {};
  for (const slug of serviceSlugs) {
    const offer = bySlug.get(slug);
    if (offer) whyBySlug[slug] = offer.summary;
  }
  const addonSlugs: string[] = [];
  if (conditions.petHair) {
    const pet = bySlug.get(PET_HAIR_SLUG);
    if (pet && pet.kind === 'addon') {
      addonSlugs.push(PET_HAIR_SLUG);
      whyBySlug[PET_HAIR_SLUG] = pet.summary;
    }
  }
  const primary = tier ? primaryByTier[tier] : null;
  return {
    tier,
    primarySlug: primary && serviceSlugs.includes(primary) ? primary : (serviceSlugs[0] ?? null),
    serviceSlugs,
    addonSlugs,
    whyBySlug,
    machinePolish:
      tier === 'bam' && serviceSlugs.every((slug) => includesMachinePolish(bySlug.get(slug))),
  };
}

const interiorOnlySlugs = new Set(['interior', 'interior-deluxe']);

/**
 * Most popular stays selected unless every recommended service is interior-only.
 * Routine, heavy soil, paint, and pet hair do not clear that bar.
 */
export function replacesPopularDefault(recommendation: ConditionRecommendation): boolean {
  return (
    recommendation.serviceSlugs.length > 0 &&
    recommendation.serviceSlugs.every((slug) => interiorOnlySlugs.has(slug))
  );
}

/** PII-free properties for condition_assessment_completed. No prices, names, or addresses. */
export function conditionAssessmentProperties(input: {
  conditions: VehicleConditions;
  recommendation: ConditionRecommendation;
  selectedServiceSlug: string | null;
}): Record<string, string | boolean> {
  const names: string[] = [];
  if (input.conditions.routine) names.push('routine');
  if (input.conditions.heavySoil) names.push('heavy_soil');
  if (input.conditions.paint) names.push('paint');
  if (input.conditions.petHair) names.push('pet_hair');
  return {
    skipped: names.length === 0,
    conditions: names.join(','),
    recommended_service: input.recommendation.primarySlug ?? '',
    recommended_addon: input.recommendation.addonSlugs[0] ?? '',
    selected_service: input.selectedServiceSlug ?? '',
  };
}
