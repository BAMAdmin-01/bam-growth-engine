import { SIZE_CLASS_IDS, type SizeClassId } from '@bam/booking-core/quote';
import { services } from './offers';

/**
 * Working defaults from the Urable price durations (discovery, Dec 15 2026)
 * and the live shop card times. Bailey set pet hair and leather to 30 minutes
 * on 2026-12-15. Headlight restoration is 0 in Urable, so it adds no time.
 * Headlight restoration is 45 minutes. Technician count and buffer are still unset.
 */
export type DurationStatus = 'working_default' | 'needs_owner_input';

export interface ServiceDurationCell {
  minutes: number | null;
  technicianCount: null;
  bufferMinutes: null;
  status: DurationStatus;
  source: 'urable-discovery-2026-12-15' | 'bailey-2026-12-15' | 'none';
}

const SOURCE = 'urable-discovery-2026-12-15' as const;

function filled(minutes: number): ServiceDurationCell {
  return {
    minutes,
    technicianCount: null,
    bufferMinutes: null,
    status: 'working_default',
    source: SOURCE,
  };
}

function blank(): ServiceDurationCell {
  return {
    minutes: null,
    technicianCount: null,
    bufferMinutes: null,
    status: 'needs_owner_input',
    source: 'none',
  };
}

function row(minutes: readonly number[]): Record<SizeClassId, ServiceDurationCell> {
  return Object.fromEntries(
    SIZE_CLASS_IDS.map((id, index) => [id, filled(minutes[index] ?? minutes[0] ?? 0)]),
  ) as Record<SizeClassId, ServiceDurationCell>;
}

function same(minutes: number): Record<SizeClassId, ServiceDurationCell> {
  return row(SIZE_CLASS_IDS.map(() => minutes));
}

function baileyRow(minutes: number): Record<SizeClassId, ServiceDurationCell> {
  return Object.fromEntries(
    SIZE_CLASS_IDS.map((id) => [
      id,
      {
        minutes,
        technicianCount: null,
        bufferMinutes: null,
        status: 'working_default' as const,
        source: 'bailey-2026-12-15' as const,
      },
    ]),
  ) as Record<SizeClassId, ServiceDurationCell>;
}

function emptyRow(): Record<SizeClassId, ServiceDurationCell> {
  return Object.fromEntries(SIZE_CLASS_IDS.map((id) => [id, blank()])) as Record<
    SizeClassId,
    ServiceDurationCell
  >;
}

/** Car, SUV, truck, large SUV, large truck, minivan. Discovery column order differs for the XL sizes. */
const bySlug: Record<string, Record<SizeClassId, ServiceDurationCell>> = {
  interior: row([120, 120, 150, 180, 150, 180]),
  'interior-deluxe': row([180, 180, 210, 240, 210, 240]),
  essentials: same(180),
  deluxe: same(210),
  'bam-detail': same(300),
  exterior: same(120),
  'bam-exterior': same(180),
  'hot-mess': same(30),
  shampooing: same(30),
  'stain-odor': same(60),
  'air-purification': same(60),
  'uv-dressing': same(30),
  'ceramic-sealant': same(30),
  'truck-bed': same(45),
  'headlight-restoration': same(45),
  'pet-hair': baileyRow(30),
  'leather-conditioning': baileyRow(30),
};

export const serviceDurationMatrix: Record<
  string,
  Record<SizeClassId, ServiceDurationCell>
> = Object.fromEntries(
  services.map((service) => [service.slug, bySlug[service.slug] ?? emptyRow()]),
);

export interface VisitDuration {
  minutes: number | null;
  petHairUnspecified: boolean;
}

/** Sum service and add-on minutes. A null add-on does not add time and is flagged. */
export function visitDurationMinutes(
  items: Array<{ serviceSlug: string; sizeId: SizeClassId; addonSlugs: string[] }>,
): VisitDuration {
  let total = 0;
  let petHairUnspecified = false;
  for (const item of items) {
    const serviceMinutes = serviceDurationMatrix[item.serviceSlug]?.[item.sizeId]?.minutes;
    if (serviceMinutes == null) return { minutes: null, petHairUnspecified };
    total += serviceMinutes;
    for (const slug of item.addonSlugs) {
      const addonMinutes = serviceDurationMatrix[slug]?.[item.sizeId]?.minutes;
      if (addonMinutes == null) {
        if (slug === 'pet-hair') petHairUnspecified = true;
        continue;
      }
      total += addonMinutes;
    }
  }
  return { minutes: total, petHairUnspecified };
}

/** The arrival grid is configured separately. This no longer invents slots from a duration. */
export function realtimeWindowsForDuration(minutes: number | null): [] {
  void minutes;
  return [];
}

export function formatDurationMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} min`;
  if (rest === 0) return hours === 1 ? '1 hr' : `${hours} hr`;
  if (rest === 30) return `${hours}.5 hr`;
  return `${hours} hr ${rest} min`;
}

/** Size-aware label. Without a size, show the Urable range across vehicle sizes. */
export function serviceDurationLabel(slug: string, sizeId?: SizeClassId | null): string {
  const row = serviceDurationMatrix[slug];
  if (!row) return 'Duration varies';
  if (sizeId) {
    const minutes = row[sizeId]?.minutes;
    return minutes == null ? 'Duration varies' : formatDurationMinutes(minutes);
  }
  const values = SIZE_CLASS_IDS.map((id) => row[id]?.minutes).filter(
    (minutes): minutes is number => minutes != null,
  );
  if (values.length === 0) return 'Duration varies';
  const min = Math.min(...values);
  const max = Math.max(...values);
  if (min === max) return formatDurationMinutes(min);
  return `${formatDurationMinutes(min)}–${formatDurationMinutes(max)}`;
}

export function serviceDurationMatrixCsv(): string {
  const header = [
    'service_slug',
    'service_name',
    ...SIZE_CLASS_IDS,
    'technician_count',
    'buffer_minutes',
    'status',
    'source',
  ];
  const rows = services.map((service) => {
    const cells = SIZE_CLASS_IDS.map((size) => {
      const minutes = serviceDurationMatrix[service.slug]?.[size]?.minutes;
      return minutes == null ? '' : String(minutes);
    });
    const status = serviceDurationMatrix[service.slug]?.car?.status ?? 'needs_owner_input';
    const source = serviceDurationMatrix[service.slug]?.car?.source ?? 'none';
    const name = service.name.includes(',') ? `"${service.name}"` : service.name;
    return [service.slug, name, ...cells, '', '', status, source].join(',');
  });
  return `${header.join(',')}\n${rows.join('\n')}\n`;
}
