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
    ? `${result.city} is in the area we are booking. We confirm the address before the visit is held.`
    : 'That ZIP is not on our list yet. Leave your email and we will tell you if service opens there.';
  return NextResponse.json({ ...result, message });
}
