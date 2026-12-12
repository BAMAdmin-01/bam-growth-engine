import { NextResponse } from 'next/server';
import { clientKey, errorBody, rateLimit } from '@/lib/http';
import { policies } from '@bam/db/catalog';
import { getRuntime } from '@/lib/runtime';

export async function GET(req: Request) {
  if (!rateLimit(clientKey(req, 'zip'), 40)) return errorBody('rate_limited', 429);
  const zip = new URL(req.url).searchParams.get('zip') ?? '';
  const match = getRuntime().engine.lookupZip(zip);
  if (match === 'invalid') {
    return NextResponse.json({ inArea: false, message: 'Enter a 5-digit ZIP code.' });
  }
  if (!match) {
    return NextResponse.json({
      inArea: true,
      listed: false,
      confirmed: false,
      message: policies.zipOutside,
    });
  }
  return NextResponse.json({
    inArea: true,
    listed: true,
    confirmed: match.confirmed,
    city: match.city,
    message: policies.zipListed,
  });
}
