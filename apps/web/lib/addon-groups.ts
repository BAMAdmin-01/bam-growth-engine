/** Add-on rows on the optional step. Ceramic sealant is filtered by the selected service. */
export const addonGroups = {
  interior: [
    'pet-hair',
    'hot-mess',
    'shampooing',
    'stain-odor',
    'air-purification',
    'leather-conditioning',
    'uv-dressing',
  ],
  exterior: ['ceramic-sealant', 'headlight-restoration', 'truck-bed'],
} as const;

export function addonsInGroup<T extends { slug: string }>(
  addons: readonly T[],
  slugs: readonly string[],
): T[] {
  return slugs.flatMap((slug) => {
    const match = addons.find((addon) => addon.slug === slug);
    return match ? [match] : [];
  });
}
