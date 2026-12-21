import { lookupModelSize, sizeMappedModels } from '@bam/booking-core';
import type { SizeClassId } from '@bam/booking-core/quote';
import { popularMakes, popularModels, vehicleYears } from './vehicle-catalog';

export const pricingSizeLabels: Record<SizeClassId, string> = {
  car: 'Car',
  suv: 'Compact / Mid SUV',
  truck: 'Truck',
  large_suv: 'Large / XL SUV',
  large_truck: 'Large / XL Truck',
  minivan: 'Minivan',
};

export interface VehicleHit {
  year: number;
  make: string;
  model: string;
  sizeId: SizeClassId | null;
  quoteOnly: boolean;
  label: string;
}

export interface PricingChoice {
  year: number | null;
  make: string;
  model: string;
  sizeId: SizeClassId;
  label: string;
}

const pairs: Array<{ make: string; model: string }> = (() => {
  const seen = new Set<string>();
  const list: Array<{ make: string; model: string }> = [];
  for (const [make, models] of Object.entries(popularModels)) {
    for (const model of models) {
      const key = `${make}\n${model}`;
      if (seen.has(key)) continue;
      seen.add(key);
      list.push({ make, model });
    }
  }
  for (const key of sizeMappedModels) {
    if (seen.has(key)) continue;
    const split = key.indexOf('\n');
    if (split < 1) continue;
    seen.add(key);
    list.push({ make: key.slice(0, split), model: key.slice(split + 1) });
  }
  return list;
})();

export function parseVehicleQuery(query: string): { year: number | null; text: string } {
  const years = new Set(vehicleYears());
  const match = query.match(/\b((?:19|20)\d{2})\b/);
  const parsed = match ? Number(match[1]) : null;
  const year = parsed && years.has(parsed) ? parsed : null;
  const text = query
    .replace(/\b(?:19|20)\d{2}\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return { year, text };
}

function haystack(make: string, model: string): string {
  return `${make} ${model}`.toLowerCase();
}

export function searchVehicles(query: string, limit = 8): VehicleHit[] {
  const { year, text } = parseVehicleQuery(query);
  const needle = text.toLowerCase();
  if (needle.length < 2) return [];
  const tokens = needle.split(' ').filter(Boolean);
  const resolvedYear = year ?? new Date().getFullYear();
  const hits: Array<VehicleHit & { score: number }> = [];

  for (const pair of pairs) {
    const hay = haystack(pair.make, pair.model);
    if (!tokens.every((token) => hay.includes(token))) continue;
    const mapped = lookupModelSize(pair.make, pair.model, resolvedYear);
    const popularMake = (popularMakes as readonly string[]).includes(pair.make) ? 0 : 1;
    const exact = hay === needle || pair.model.toLowerCase() === needle ? 0 : 1;
    const starts = hay.startsWith(needle) || pair.model.toLowerCase().startsWith(tokens.at(-1) ?? '') ? 0 : 1;
    hits.push({
      year: resolvedYear,
      make: pair.make,
      model: pair.model,
      sizeId: mapped && !mapped.quoteOnly ? (mapped.sizeId as SizeClassId) : null,
      quoteOnly: mapped?.quoteOnly === true,
      label: year ? `${year} ${pair.make} ${pair.model}` : `${pair.make} ${pair.model}`,
      score: exact * 4 + starts * 2 + popularMake,
    });
  }

  hits.sort((left, right) => left.score - right.score || left.label.localeCompare(right.label));
  return hits.slice(0, limit).map(({ score: _score, ...hit }) => hit);
}

export function choiceFromHit(hit: VehicleHit): PricingChoice | null {
  if (!hit.sizeId) return null;
  return {
    year: hit.year,
    make: hit.make,
    model: hit.model,
    sizeId: hit.sizeId,
    label: hit.label,
  };
}

export function choiceFromSize(sizeId: SizeClassId): PricingChoice {
  return {
    year: null,
    make: '',
    model: '',
    sizeId,
    label: pricingSizeLabels[sizeId],
  };
}

export function bookHref(serviceSlug: string, choice: PricingChoice | null): string {
  const params = new URLSearchParams();
  params.set('service', serviceSlug);
  if (choice) {
    params.set('size', choice.sizeId);
    if (choice.year) params.set('year', String(choice.year));
    if (choice.make) params.set('make', choice.make);
    if (choice.model) params.set('model', choice.model);
  }
  return `/book?${params.toString()}`;
}

export function priceCaption(choice: PricingChoice | null): string | null {
  if (!choice) return null;
  if (choice.make && choice.model) return `for your ${choice.label}`;
  return `for a ${choice.label}`;
}
