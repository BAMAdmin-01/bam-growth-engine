import { NextResponse } from 'next/server';
import {
  asRecord,
  asString,
  clientKey,
  errorBody,
  rateLimit,
  readJson,
  sameOrigin,
} from '@/lib/http';
import { availabilityCapacity, policies, realtimeWindowsForDuration } from '@bam/db/catalog';
import { getRuntime } from '@/lib/runtime';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'availability'))) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  const result = await getRuntime().engine.availability({
    zip: asString(body?.zip),
    now: new Date(),
  });
  if (!result.ok) return errorBody(result.error, 400);
  const message = result.needsConfirmation ? policies.zipOutside : policies.zipListed;
  return NextResponse.json({
    ...result,
    message,
    realtimeDurationSlots: realtimeWindowsForDuration(null),
    durationStatus: 'needs_owner_input' as const,
    capacity: availabilityCapacity.concurrentJobs,
  });
}
