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
import { completeBookingDraft } from '@/lib/booking-drafts';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'draft-complete'), 20)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  const token = asString(body?.token);
  if (!token) return errorBody('invalid', 400);
  await completeBookingDraft(token);
  return NextResponse.json({ ok: true });
}
