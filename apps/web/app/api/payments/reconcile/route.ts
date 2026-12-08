import { NextResponse } from 'next/server';
import Stripe from 'stripe';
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
  const body = asRecord(await readJson(req));
  if (!body) return errorBody('invalid', 400);
  const { engine, store } = getRuntime();
  const bookingId = asString(body.bookingId);
  const token = asString(body.confirmationToken);
  const visible = await engine.readByToken(bookingId, token);
  if (!visible) return errorBody('not_found', 404);
  const stored = await store.getBooking(bookingId);
  const mode = stripeMode(process.env.STRIPE_SECRET_KEY);
  if (stored && mode === 'test' && stored.paymentIntentId && stored.status !== 'confirmed') {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? '');
    const intent = await stripe.paymentIntents.retrieve(stored.paymentIntentId);
    if (!intent.livemode && intent.status === 'succeeded') {
      await engine.ingestStripeEvent({
        eventId: `reconcile_${intent.id}`,
        type: 'payment_intent.succeeded',
        paymentIntentId: intent.id,
        amountCents: intent.amount,
        now: new Date(),
      });
      await drainOutbox();
    }
  }
  const updated = await engine.readByToken(bookingId, token);
  if (!updated) return errorBody('not_found', 404);
  return NextResponse.json(publicBooking(updated, serviceName(updated.serviceId)));
}
