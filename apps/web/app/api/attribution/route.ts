import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  clickIdsFromSearch,
  decodeAttributionCookie,
  encodeAttributionCookie,
  mergeAttribution,
} from '@bam/booking-core';
import {
  asRecord,
  asString,
  clientKey,
  errorBody,
  rateLimit,
  readJson,
  sameOrigin,
} from '@/lib/http';
import { isProduction, ownHosts } from '@/lib/env';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'attr'), 60)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  const pageUrl = asString(body?.pageUrl);
  if (!pageUrl) return NextResponse.json({ ok: true });
  const incoming = clickIdsFromSearch({
    pageUrl,
    referrer: asString(body?.referrer) || null,
  });
  const jar = await cookies();
  const previous = decodeAttributionCookie(jar.get('bam_attr')?.value);
  const anonId = previous?.anonId ?? crypto.randomUUID();
  const next = mergeAttribution(previous, incoming, anonId, ownHosts());
  jar.set('bam_attr', encodeAttributionCookie(next), {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProduction(),
    path: '/',
    maxAge: 60 * 60 * 24 * 90,
  });
  return NextResponse.json({ ok: true });
}
