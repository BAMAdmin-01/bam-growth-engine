/**
 * Ceramic sealant is already in Deluxe Detail, Deluxe Exterior, BAM Detail,
 * and BAM Exterior. Interior-only services have no exterior work.
 * The add-on is offered only with Essentials Detail.
 */
const exteriorOnly = new Set(['exterior', 'bam-exterior']);
const interiorAddons = new Set([
  'pet-hair',
  'hot-mess',
  'shampooing',
  'stain-odor',
  'air-purification',
  'leather-conditioning',
  'uv-dressing',
]);
const shampooIncluded = new Set(['deluxe', 'interior-deluxe', 'bam-detail']);
const uvIncluded = new Set(['deluxe', 'bam-detail', 'interior-deluxe']);
const truckSizes = new Set(['truck', 'large_truck']);

export function addonOfferedWithService(
  addonSlug: string,
  serviceSlug: string,
  sizeId?: string | null,
): boolean {
  if (addonSlug === 'ceramic-sealant') return serviceSlug === 'essentials';
  if (exteriorOnly.has(serviceSlug) && interiorAddons.has(addonSlug)) return false;
  if (addonSlug === 'shampooing') return !shampooIncluded.has(serviceSlug);
  if (addonSlug === 'uv-dressing') return !uvIncluded.has(serviceSlug);
  if (addonSlug === 'truck-bed' && sizeId && !truckSizes.has(sizeId)) return false;
  return true;
}
