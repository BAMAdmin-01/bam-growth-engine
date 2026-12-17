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
import { optOutBookingDraft } from '@/lib/booking-drafts';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'draft-opt-out'), 20)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  const token = asString(body?.token);
  if (!token) return errorBody('invalid', 400);
  const removed = await optOutBookingDraft(token);
  if (!removed) return errorBody('not_found', 400);
  return NextResponse.json({
    ok: true,
    message: 'We removed the saved contact details and stopped follow-up.',
  });
}
