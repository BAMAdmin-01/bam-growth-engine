import type { SizeClassId } from '@bam/booking-core/quote';
import type { PricingChoice } from '@/lib/pricing-search';

export const pricingChoiceKey = 'bam-pricing-choice';
export const pricingTabKey = 'bam-pricing-tab';

export type PricingTab = 'full' | 'interior' | 'exterior';

const sizeIds: SizeClassId[] = ['car', 'suv', 'truck', 'large_suv', 'large_truck', 'minivan'];
const tabs: PricingTab[] = ['full', 'interior', 'exterior'];

function isSizeId(value: unknown): value is SizeClassId {
  return typeof value === 'string' && sizeIds.includes(value as SizeClassId);
}

export function readPricingChoice(): PricingChoice | null {
  try {
    const raw = sessionStorage.getItem(pricingChoiceKey);
    if (!raw) return null;
    const saved = JSON.parse(raw) as Partial<PricingChoice>;
    if (!isSizeId(saved.sizeId) || typeof saved.label !== 'string') return null;
    return {
      year: typeof saved.year === 'number' ? saved.year : null,
      make: typeof saved.make === 'string' ? saved.make : '',
      model: typeof saved.model === 'string' ? saved.model : '',
      sizeId: saved.sizeId,
      label: saved.label,
    };
  } catch {
    sessionStorage.removeItem(pricingChoiceKey);
    return null;
  }
}

export function writePricingChoice(choice: PricingChoice | null): void {
  if (!choice) {
    sessionStorage.removeItem(pricingChoiceKey);
    return;
  }
  sessionStorage.setItem(pricingChoiceKey, JSON.stringify(choice));
}

export function readPricingTab(): PricingTab {
  const saved = sessionStorage.getItem(pricingTabKey);
  return tabs.includes(saved as PricingTab) ? (saved as PricingTab) : 'full';
}

export function writePricingTab(tab: PricingTab): void {
  sessionStorage.setItem(pricingTabKey, tab);
}
