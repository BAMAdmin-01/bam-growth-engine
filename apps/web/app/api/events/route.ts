import { NextResponse } from 'next/server';
import { clientKey, rateLimit, readJson, sameOrigin } from '@/lib/http';

/** Staging sink. Off unless NEXT_PUBLIC_ANALYTICS_ENABLED=true. Never calls an ad platform. */
export async function POST(req: Request) {
  if (process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== 'true') {
    return NextResponse.json({ accepted: false });
  }
  if (!sameOrigin(req)) return NextResponse.json({ accepted: false }, { status: 403 });
  if (!rateLimit(clientKey(req, 'events'), 120)) {
    return NextResponse.json({ accepted: false }, { status: 429 });
  }
  await readJson(req);
  return NextResponse.json({ accepted: true });
}
