import { NextResponse } from 'next/server';
import {
  asRecord,
  asString,
  asStringArray,
  clientKey,
  errorBody,
  rateLimit,
  readJson,
  sameOrigin,
} from '@/lib/http';
import {
  availabilityCapacity,
  policies,
  services,
  visitDurationMinutes,
} from '@bam/db/catalog';
import type { SizeClassId } from '@bam/booking-core/quote';
import { getRuntime } from '@/lib/runtime';

function durationFrom(value: unknown) {
  if (!Array.isArray(value)) return { minutes: undefined as number | undefined, petHairUnspecified: false };
  const items = value.flatMap((item) => {
    const row = asRecord(item);
    const service = services.find((entry) => entry.id === asString(row?.serviceId));
    const size = asString(row?.sizeClassId) as SizeClassId;
    if (!row || !service) return [];
    const addonSlugs = asStringArray(row.addonIds).flatMap((id) => {
      const addon = services.find((entry) => entry.id === id);
      return addon ? [addon.slug] : [];
    });
    return [{ serviceSlug: service.slug, sizeId: size, addonSlugs }];
  });
  if (items.length === 0) return { minutes: undefined as number | undefined, petHairUnspecified: false };
  const visit = visitDurationMinutes(items);
  return { minutes: visit.minutes ?? undefined, petHairUnspecified: visit.petHairUnspecified };
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'availability'))) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  const duration = durationFrom(body?.vehicles);
  const result = await getRuntime().engine.availability({
    zip: asString(body?.zip),
    now: new Date(),
    durationMinutes: duration.minutes ?? undefined,
  });
  if (!result.ok) return errorBody(result.error, 400);
  const message = result.needsConfirmation ? policies.zipOutside : policies.zipListed;
  return NextResponse.json({
    ...result,
    message,
    durationMinutes: duration.minutes,
    petHairDurationUnspecified: duration.petHairUnspecified,
    durationStatus: 'working_default' as const,
    capacity: availabilityCapacity.concurrentJobs,
  });
}
