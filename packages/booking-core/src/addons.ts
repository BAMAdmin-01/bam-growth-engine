/**
 * Ceramic sealant is already in Deluxe Detail, Deluxe Exterior, BAM Detail,
 * and BAM Exterior. Interior-only services have no exterior work.
 * The add-on is offered only with Essentials Detail.
 */
export function addonOfferedWithService(addonSlug: string, serviceSlug: string): boolean {
  if (addonSlug !== 'ceramic-sealant') return true;
  return serviceSlug === 'essentials';
}
