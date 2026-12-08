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
import { getRuntime, publicBooking, serviceName } from '@/lib/runtime';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'lookup'), 10)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  if (!body) return errorBody('invalid', 400);
  const booking = await getRuntime().engine.readByEmail(
    asString(body.bookingId),
    asString(body.email),
  );
  if (!booking) return errorBody('not_found', 404);
  return NextResponse.json(publicBooking(booking, serviceName(booking.serviceId)));
}
