import { NextResponse } from 'next/server';
import { clientKey, errorBody, rateLimit, readJson, sameOrigin } from '@/lib/http';

/** No promo codes are configured. The field never unlocks a discount. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'promo'), 10)) return errorBody('rate_limited', 429);
  await readJson(req);
  return NextResponse.json(
    { ok: false, message: 'That code is not active.' },
    { status: 400 },
  );
}
