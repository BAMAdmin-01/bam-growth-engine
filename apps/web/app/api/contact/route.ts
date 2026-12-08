import { NextResponse } from 'next/server';
import { asRecord, clientKey, errorBody, rateLimit, readJson, sameOrigin } from '@/lib/http';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'contact'), 8)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  const honeypot = typeof body?.companyWebsite === 'string' ? body.companyWebsite.trim() : '';
  if (honeypot) {
    return NextResponse.json({
      delivered: false,
      message: 'Nothing was emailed. Call the shop if you still need to reach BAM.',
    });
  }
  return NextResponse.json({
    delivered: false,
    message:
      'This form is not connected to an inbox yet. Nothing was emailed. Please call (859) 710-1320.',
  });
}
