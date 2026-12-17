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
  if (!rateLimit(clientKey(req, 'waitlist'), 8)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  if (!body) return errorBody('invalid', 400);
  const result = await getRuntime().engine.addWaitlist({
    zip: asString(body.zip),
    email: asString(body.email),
    companyWebsite: asString(body.companyWebsite),
    now: new Date(),
  });
  if (!result.ok) return errorBody(result.error, 400);
  return NextResponse.json({
    ok: true,
    message: result.ignored
      ? 'Nothing was saved.'
      : 'Saved. We will use it only to tell you if service opens in that ZIP.',
  });
}
