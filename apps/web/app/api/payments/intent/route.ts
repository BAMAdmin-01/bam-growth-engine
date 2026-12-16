import { NextResponse } from 'next/server';
import {
  MockStripe,
  createTestCustomer,
  createTestDepositIntent,
  stripeMode,
} from '@bam/integrations';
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
import { logInfo } from '@bam/booking-core';

const mockStripe = globalThis as { __bamMockStripe?: MockStripe };

function mocks(): MockStripe {
  mockStripe.__bamMockStripe ??= new MockStripe();
  return mockStripe.__bamMockStripe;
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'pay'), 15)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  if (!body) return errorBody('invalid', 400);
  const { engine, store } = getRuntime();
  const prepared = await engine.prepareDeposit(
    asString(body.bookingId),
    asString(body.confirmationToken),
  );
  if (!prepared.ok) return errorBody(prepared.error, prepared.error === 'hold_expired' ? 400 : 404);

  const mode = stripeMode(process.env.STRIPE_SECRET_KEY);
  if (mode === 'refused') return errorBody('live_key_refused', 503);

  const customerKey = `cus_${prepared.booking.customerId}`;
  let stripeCustomerId = await store.getStripeCustomerId(prepared.booking.customerId);
  if (!stripeCustomerId) {
    if (mode === 'test') {
      const email = await store.customerEmail(prepared.booking.customerId);
      if (!email) return errorBody('not_found', 404);
      stripeCustomerId = await createTestCustomer(process.env.STRIPE_SECRET_KEY ?? '', {
        idempotencyKey: customerKey,
        email,
        name: 'BAM customer',
      });
    } else {
      stripeCustomerId = await mocks().createCustomer(customerKey);
    }
    await store.setStripeCustomerId(prepared.booking.customerId, stripeCustomerId);
  }

  const intent =
    mode === 'test'
      ? await createTestDepositIntent(process.env.STRIPE_SECRET_KEY ?? '', {
          amountCents: prepared.amountCents,
          idempotencyKey: prepared.idempotencyKey,
          bookingId: prepared.booking.id,
          stripeCustomerId,
        })
      : await mocks().createDepositIntent({
          amountCents: prepared.amountCents,
          idempotencyKey: prepared.idempotencyKey,
          bookingId: prepared.booking.id,
        });

  const saved = await engine.rememberDeposit({
    bookingId: prepared.booking.id,
    paymentIntentId: intent.id,
    amountCents: intent.amountCents,
    now: new Date(),
  });
  if (!saved.ok) return errorBody(saved.error, 409);
  logInfo('deposit intent ready', { bookingId: prepared.booking.id, mode });
  return NextResponse.json({
    mode,
    paymentIntentId: intent.id,
    amountCents: intent.amountCents,
    clientSecret: mode === 'test' ? intent.clientSecret : null,
    placeholderDeposit: prepared.booking.placeholderDeposit,
  });
}
