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
  const message = result.inArea
    ? result.confirmed
      ? `${result.city} is on the service-area list.`
      : `${result.city} is on the placeholder list only. Bailey has not confirmed this ZIP (D4).`
    : 'That ZIP is not on the placeholder list. You can leave an email and we will keep it on this staging server only.';
  return NextResponse.json({ ...result, message });
}
