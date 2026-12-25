import type { SizeClassId } from '@bam/booking-core/quote';
import { formatPrice, services } from '@bam/db/catalog';
import type { PricingChoice } from '@/lib/pricing-search';

export const pricingSizePlurals: Record<SizeClassId, string> = {
  car: 'cars',
  suv: 'SUVs',
  truck: 'trucks',
  large_suv: 'large SUVs',
  large_truck: 'large trucks',
  minivan: 'minivans',
};

/** Essentials Interior is the catalog standalone starting price for each size. */
export function standaloneStartingCents(sizeId: SizeClassId): number | null {
  return services.find((service) => service.slug === 'interior')?.prices[sizeId] ?? null;
}

export function pricingHelperText(choice: PricingChoice | null): string {
  const sizeId = choice?.sizeId ?? 'car';
  const cents = standaloneStartingCents(sizeId);
  const price = cents === null ? 'request' : formatPrice(cents).replace(/\.00$/, '');
  return `Prices shown are for ${pricingSizePlurals[sizeId]}. Standalone services start at ${price}.`;
}

/** Essentials Detail is the catalog full-detailing starting price for each size. */
export function fullDetailingStartingCents(sizeId: SizeClassId): number | null {
  return services.find((service) => service.slug === 'essentials')?.prices[sizeId] ?? null;
}

export function fullDetailingHelperText(choice: PricingChoice | null): string {
  const sizeId = choice?.sizeId ?? 'car';
  const cents = fullDetailingStartingCents(sizeId);
  const price = cents === null ? 'request' : formatPrice(cents).replace(/\.00$/, '');
  return `Prices shown are for ${pricingSizePlurals[sizeId]}. Full detailing starts at ${price}.`;
}
