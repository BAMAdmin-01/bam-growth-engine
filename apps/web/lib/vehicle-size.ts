import type { SizeClassId } from '@bam/booking-core/quote';

export { vehicleMakes, vehicleYears } from './vehicle-catalog';

const rules: Array<{ test: RegExp; size: SizeClassId }> = [
  { test: /\b(odyssey|sienna|carnival|pacifica|caravan|sedona)\b/i, size: 'minivan' },
  {
    test: /\b(suburban|expedition|escalade|navigator|tahoe|yukon|sequoia|armada|wagoneer|qx80|gls)\b|\bx7\b/i,
    size: 'large_suv',
  },
  { test: /\b(f-?250|f-?350|f-?450|2500|3500)\b/i, size: 'large_truck' },
  {
    test: /\b(f-?150|silverado|sierra|ram 1500|tundra|tacoma|frontier|ranger|colorado|canyon|ridgeline|maverick|gladiator)\b/i,
    size: 'truck',
  },
  {
    test: /\b(cr-?v|rav4|equinox|escape|cx-5|cx-9|tucson|sportage|rogue|forester|outback|explorer|highlander|pilot|4runner|wrangler|grand cherokee|pathfinder|telluride|palisade|atlas|sorento|santa fe|murano|edge|blazer|bronco|model y|model x)\b/i,
    size: 'suv',
  },
];

export function inferSize(model: string): SizeClassId | null {
  const name = model.trim();
  if (!name) return null;
  for (const rule of rules) {
    if (rule.test.test(name)) return rule.size;
  }
  return null;
}
