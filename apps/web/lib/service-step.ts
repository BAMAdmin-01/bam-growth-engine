/** Full details first. Half services stay visible underneath, not in a menu. */
export const serviceStepLayout = {
  full: ['essentials', 'deluxe', 'bam-detail'],
  interior: ['interior', 'interior-deluxe'],
  exterior: ['exterior', 'bam-exterior'],
} as const;

export function servicesInStepOrder<T extends { slug: string }>(
  services: readonly T[],
  slugs: readonly string[],
): T[] {
  return slugs.flatMap((slug) => {
    const match = services.find((service) => service.slug === slug);
    return match ? [match] : [];
  });
}
