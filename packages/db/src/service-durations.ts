import { SIZE_CLASS_IDS, type SizeClassId } from '@bam/booking-core/quote';
import { services } from './offers';

export interface ServiceDurationCell {
  minutes: null;
  technicianCount: null;
  bufferMinutes: null;
  status: 'needs_owner_input';
}

const emptyCell = (): ServiceDurationCell => ({
  minutes: null,
  technicianCount: null,
  bufferMinutes: null,
  status: 'needs_owner_input',
});

/** Every catalog service by every vehicle class. Bailey fills the minutes. None are guessed. */
export const serviceDurationMatrix: Record<
  string,
  Record<SizeClassId, ServiceDurationCell>
> = Object.fromEntries(
  services.map((service) => [
    service.slug,
    Object.fromEntries(SIZE_CLASS_IDS.map((id) => [id, emptyCell()])) as Record<
      SizeClassId,
      ServiceDurationCell
    >,
  ]),
);

/** Null minutes do not create appointment slots. */
export function realtimeWindowsForDuration(minutes: number | null): [] {
  if (minutes !== null) {
    throw new Error('A filled duration still needs an owner-approved scheduler');
  }
  return [];
}

export function serviceDurationMatrixCsv(): string {
  const header = [
    'service_slug',
    'service_name',
    ...SIZE_CLASS_IDS,
    'technician_count',
    'buffer_minutes',
    'status',
  ];
  const rows = services.map((service) =>
    [
      service.slug,
      service.name.includes(',') ? `"${service.name}"` : service.name,
      ...SIZE_CLASS_IDS.map(() => ''),
      '',
      '',
      'needs_owner_input',
    ].join(','),
  );
  return `${header.join(',')}\n${rows.join('\n')}\n`;
}
