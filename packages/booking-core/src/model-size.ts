import type { SizeClassId } from './quote';
import { MODEL_SIZE_ROWS, type ModelSizeRow } from './model-size-rows';

export type { ModelSizeRow };

const byModel = new Map<string, ModelSizeRow[]>();
for (const row of MODEL_SIZE_ROWS) {
  const key = `${row.make}\n${row.model}`;
  const list = byModel.get(key);
  if (list) list.push(row);
  else byModel.set(key, [row]);
}

/** Make and model pairs that have any class or quote row. */
export const sizeMappedModels: ReadonlySet<string> = new Set(byModel.keys());

/** Exact NHTSA make and model. The narrowest matching year range wins. */
export function modelRequiresQuote(make: string, model: string, year: number | null): boolean {
  return lookupModelSize(make, model, year)?.quoteOnly === true;
}

export function lookupModelSize(
  make: string,
  model: string,
  year: number | null,
): ModelSizeRow | null {
  if (!make || !model || year == null) return null;
  const rows = byModel.get(`${make}\n${model}`);
  if (!rows) return null;
  const matches = rows.filter((row) => year >= row.yearFrom && year <= row.yearTo);
  matches.sort((a, b) => a.yearTo - a.yearFrom - (b.yearTo - b.yearFrom));
  return matches[0] ?? null;
}

/**
 * Use the map when the customer did not correct it.
 * A different class is kept and marked for review.
 */
export function resolveVehicleSize(input: {
  make?: string | null;
  model?: string | null;
  year?: number | null;
  sizeClassId: SizeClassId;
}): {
  sizeClassId: SizeClassId;
  sizeReview: boolean;
  mappedSizeClassId: SizeClassId | null;
  quoteOnly: boolean;
} {
  const mapped = lookupModelSize(input.make ?? '', input.model ?? '', input.year ?? null);
  if (!mapped) {
    return {
      sizeClassId: input.sizeClassId,
      sizeReview: false,
      mappedSizeClassId: null,
      quoteOnly: false,
    };
  }
  if (mapped.quoteOnly) {
    return {
      sizeClassId: input.sizeClassId,
      sizeReview: input.sizeClassId !== mapped.sizeId,
      mappedSizeClassId: mapped.sizeId,
      quoteOnly: true,
    };
  }
  if (input.sizeClassId === mapped.sizeId) {
    return {
      sizeClassId: mapped.sizeId,
      sizeReview: false,
      mappedSizeClassId: mapped.sizeId,
      quoteOnly: false,
    };
  }
  return {
    sizeClassId: input.sizeClassId,
    sizeReview: true,
    mappedSizeClassId: mapped.sizeId,
    quoteOnly: false,
  };
}
