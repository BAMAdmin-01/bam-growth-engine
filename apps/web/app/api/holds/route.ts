import { NextResponse } from 'next/server';
import { SIZE_CLASS_IDS, modelRequiresQuote, type SizeClassId } from '@bam/booking-core';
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
import { services, visitDurationMinutes } from '@bam/db/catalog';
import { getRuntime } from '@/lib/runtime';

const sizes = new Set<string>(SIZE_CLASS_IDS);

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'holds'), 20)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  const size = asString(body?.sizeClassId);
  if (!body || !sizes.has(size)) return errorBody('invalid', 400);
  const listed = Array.isArray(body.vehicles)
    ? body.vehicles
    : [
        {
          serviceId: asString(body.serviceId),
          sizeClassId: size,
          addonIds: asStringArray(body.addonIds),
        },
      ];
  const duration = visitDurationMinutes(
    listed.flatMap((item) => {
      const row = asRecord(item);
      const service = services.find((entry) => entry.id === asString(row?.serviceId));
      if (!row || !service) return [];
      return [
        {
          serviceSlug: service.slug,
          sizeId: asString(row.sizeClassId) as SizeClassId,
          addonSlugs: asStringArray(row.addonIds).flatMap((id) => {
            const addon = services.find((entry) => entry.id === id);
            return addon ? [addon.slug] : [];
          }),
        },
      ];
    }),
  );
  const quoted = listed.some((item) => {
    const row = asRecord(item);
    if (!row) return false;
    const year = typeof row.year === 'number' ? row.year : null;
    return modelRequiresQuote(asString(row.make), asString(row.model), year);
  });
  if (quoted) return errorBody('quote_required', 400);
  const result = await getRuntime().engine.createHold({
    sessionId: asString(body.sessionId),
    zip: asString(body.zip),
    serviceId: asString(body.serviceId),
    sizeClassId: size as SizeClassId,
    addonIds: asStringArray(body.addonIds),
    start: asString(body.start),
    end: asString(body.end),
    now: new Date(),
    durationMinutes: duration.minutes ?? undefined,
  });
  if (!result.ok) return errorBody(result.error, result.error === 'overlap' ? 409 : 400);
  return NextResponse.json({
    holdId: result.hold.id,
    expiresAt: result.hold.expiresAt,
    start: result.hold.start,
    end: result.hold.end,
    label: result.label,
  });
}
