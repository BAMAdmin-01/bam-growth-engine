import { NextResponse } from 'next/server';
import { analyticsMaySend } from '@/lib/marketing-events';
import { isProduction } from '@/lib/env';
import { clientKey, rateLimit, readJson, sameOrigin } from '@/lib/http';

/** Accepts events only in production when the analytics flag is on. Never calls an ad platform. */
export async function POST(req: Request) {
  if (
    !analyticsMaySend({
      analyticsEnabled: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true',
      production: isProduction(),
    })
  ) {
    return NextResponse.json({ accepted: false });
  }
  if (!sameOrigin(req)) return NextResponse.json({ accepted: false }, { status: 403 });
  if (!rateLimit(clientKey(req, 'events'), 120)) {
    return NextResponse.json({ accepted: false }, { status: 429 });
  }
  await readJson(req);
  return NextResponse.json({ accepted: true });
}
