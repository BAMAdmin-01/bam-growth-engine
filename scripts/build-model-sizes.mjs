import { readFileSync, writeFileSync } from 'node:fs';
import { classifyModel } from '../packages/booking-core/src/model-size-rules.ts';

const data = JSON.parse(readFileSync('/tmp/nhtsa-passenger-models.json', 'utf8'));
const rows = [];
const judgmentKeys = new Set();

for (const [make, models] of Object.entries(data)) {
  for (const [model, years] of Object.entries(models)) {
    const entries = Object.entries(years)
      .map(([year, type]) => ({ year: Number(year), type }))
      .sort((a, b) => a.year - b.year);
    let current = null;
    for (const entry of entries) {
      const decision = classifyModel(model, entry.type, make, entry.year);
      if (
        current &&
        current.decision.sizeId === decision.sizeId &&
        current.decision.source === decision.source &&
        current.decision.confidence === decision.confidence &&
        entry.year === current.yearTo + 1
      ) {
        current.yearTo = entry.year;
        continue;
      }
      if (current) rows.push(current);
      current = { make, model, yearFrom: entry.year, yearTo: entry.year, decision };
    }
    if (current) rows.push(current);
    if (rows.at(-1)?.decision.confidence === 'judgment') {
      judgmentKeys.add(`${make}\t${model}`);
    }
  }
}

const grouped = new Map();
for (const row of rows) {
  const key = `${row.make}\n${row.model}`;
  const list = grouped.get(key) ?? [];
  list.push(row);
  grouped.set(key, list);
}
const smoothed = [];
for (const list of grouped.values()) {
  const counts = new Map();
  let total = 0;
  for (const row of list) {
    if (row.decision.source !== 'nhtsa-vehicle-type') continue;
    const span = row.yearTo - row.yearFrom + 1;
    counts.set(row.decision.sizeId, (counts.get(row.decision.sizeId) ?? 0) + span);
    total += span;
  }
  let majority = null;
  let majorityYears = 0;
  for (const [sizeId, years] of counts) {
    if (years > majorityYears) {
      majority = sizeId;
      majorityYears = years;
    }
  }
  for (const row of list) {
    const span = row.yearTo - row.yearFrom + 1;
    if (
      majority &&
      total >= 5 &&
      majorityYears / total >= 0.7 &&
      row.decision.source === 'nhtsa-vehicle-type' &&
      row.decision.sizeId !== majority &&
      span <= 3
    ) {
      row.decision = {
        sizeId: majority,
        source: 'nhtsa-type-smoothed',
        confidence: 'rule-derived',
        note: 'NHTSA vehicle type disagreed for a short span. Kept the class used in most years.',
      };
    }
    smoothed.push(row);
  }
}
const collapsed = [];
for (const row of smoothed.sort(
  (a, b) =>
    a.make.localeCompare(b.make) || a.model.localeCompare(b.model) || a.yearFrom - b.yearFrom,
)) {
  const prev = collapsed.at(-1);
  if (
    prev &&
    prev.make === row.make &&
    prev.model === row.model &&
    prev.decision.sizeId === row.decision.sizeId &&
    prev.decision.quoteOnly === row.decision.quoteOnly &&
    prev.yearTo + 1 === row.yearFrom
  ) {
    prev.yearTo = row.yearTo;
    continue;
  }
  collapsed.push(row);
}
rows.length = 0;
rows.push(...collapsed);

const ts = `import type { ModelSizeConfidence, ModelSizeId } from './model-size-rules';

export interface ModelSizeRow {
  make: string;
  model: string;
  yearFrom: number;
  yearTo: number;
  sizeId: ModelSizeId;
  source: string;
  confidence: ModelSizeConfidence;
  note: string;
  quoteOnly: boolean;
}

/** Built from NHTSA passenger models, 1990-2027, and model-size-rules.ts. */
export const MODEL_SIZE_ROWS: readonly ModelSizeRow[] = ${JSON.stringify(
  rows.map((row) => ({
    make: row.make,
    model: row.model,
    yearFrom: row.yearFrom,
    yearTo: row.yearTo,
    sizeId: row.decision.sizeId,
    source: row.decision.source,
    confidence: row.decision.confidence,
    note: row.decision.note,
    quoteOnly: row.decision.quoteOnly === true,
  })),
  null,
  2,
)};
`;
writeFileSync('packages/booking-core/src/model-size-rows.ts', ts);

const header = 'make,model,years,class,source,confidence,note\n';
const csv = rows
  .map((row) => {
    const years =
      row.yearFrom === row.yearTo ? String(row.yearFrom) : `${row.yearFrom}-${row.yearTo}`;
    const cells = [
      row.make,
      row.model,
      years,
      row.decision.quoteOnly ? 'quote' : row.decision.sizeId,
      row.decision.source,
      row.decision.confidence,
      row.decision.note,
    ];
    return cells.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',');
  })
  .join('\n');
writeFileSync('docs/operations/model-size-map.csv', `${header}${csv}\n`);
const mappedMakes = new Set(rows.map((row) => row.make));
const allMakes = [
  ...readFileSync('apps/web/lib/vehicle-makes.ts', 'utf8').matchAll(/^\s*'([^']+)',?$/gm),
].map((match) => match[1]);
const unmapped = allMakes.filter((make) => !mappedMakes.has(make));
writeFileSync(
  'docs/operations/model-size-unmapped-makes.csv',
  `make,status\n${unmapped.map((make) => `"${make.replaceAll('"', '""')}","unmapped"`).join('\n')}\n`,
);

const mapped = new Set(rows.map((row) => `${row.make}\t${row.model}`));
const summary = {
  rows: rows.length,
  models: mapped.size,
  makes: new Set(rows.map((row) => row.make)).size,
  judgment: [...judgmentKeys].sort(),
};
writeFileSync('/tmp/model-size-summary.json', JSON.stringify(summary, null, 2));
console.log(
  JSON.stringify({ models: summary.models, rows: summary.rows, judgment: summary.judgment.length }),
);
