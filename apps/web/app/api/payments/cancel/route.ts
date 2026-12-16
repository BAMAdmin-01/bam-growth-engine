import { NextResponse } from 'next/server';
import { cancelTestPaymentIntent, stripeMode } from '@bam/integrations';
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

/** Cancels an unpaid test PaymentIntent after the hold ends. Never touches a live key. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'pay'), 15)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  if (!body) return errorBody('invalid', 400);
  const found = await getRuntime().engine.unpaidIntent(
    asString(body.bookingId),
    asString(body.confirmationToken),
  );
  if (!found.ok) return errorBody(found.error, 404);
  const mode = stripeMode(process.env.STRIPE_SECRET_KEY);
  if (mode === 'refused') return errorBody('live_key_refused', 503);
  if (mode === 'test' && found.paymentIntentId) {
    await cancelTestPaymentIntent(process.env.STRIPE_SECRET_KEY ?? '', found.paymentIntentId);
  }
  return NextResponse.json({ ok: true });
}
