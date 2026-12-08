import { NextResponse } from 'next/server';
import { clientKey, errorBody, rateLimit } from '@/lib/http';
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
      inArea: false,
      confirmed: false,
      message: 'That ZIP is not on the placeholder list. The real service area is not confirmed.',
    });
  }
  return NextResponse.json({
    inArea: true,
    confirmed: match.confirmed,
    city: match.city,
    message: match.confirmed
      ? `${match.city} is confirmed.`
      : `${match.city} is on the placeholder list only. Bailey has not confirmed this ZIP.`,
  });
}
