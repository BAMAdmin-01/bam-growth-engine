import { NextResponse } from 'next/server';
import { stripeMode } from '@bam/integrations';
import {
  asRecord,
  asString,
  clientKey,
  errorBody,
  rateLimit,
  readJson,
  sameOrigin,
} from '@/lib/http';
import { drainOutbox, getRuntime, publicBooking, serviceName } from '@/lib/runtime';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'pay'))) return errorBody('rate_limited', 429);
  if (stripeMode(process.env.STRIPE_SECRET_KEY) === 'test') return errorBody('forbidden', 403);
  if (stripeMode(process.env.STRIPE_SECRET_KEY) === 'refused')
    return errorBody('live_key_refused', 503);
  const body = asRecord(await readJson(req));
  if (!body) return errorBody('invalid', 400);
  const { engine, store } = getRuntime();
  const bookingId = asString(body.bookingId);
  const visible = await engine.readByToken(bookingId, asString(body.confirmationToken));
  if (!visible) return errorBody('not_found', 404);
  const booking = await store.getBooking(bookingId);
  if (!booking?.paymentIntentId || booking.depositCents === null)
    return errorBody('not_found', 404);
  await engine.ingestStripeEvent({
    eventId: `mock_${booking.paymentIntentId}`,
    type: 'payment_intent.succeeded',
    paymentIntentId: booking.paymentIntentId,
    amountCents: booking.depositCents,
    now: new Date(),
  });
  await drainOutbox();
  const updated = await engine.readByToken(bookingId, asString(body.confirmationToken));
  if (!updated) return errorBody('not_found', 404);
  return NextResponse.json(publicBooking(updated, serviceName(updated.serviceId)));
}
