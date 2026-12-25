import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { verifyStripeSignature } from '@bam/integrations';
import { getGiftLedger, logInfo } from '@bam/booking-core';
import { drainOutbox, getRuntime } from '@/lib/runtime';

function paymentFromEvent(event: Stripe.Event): { id: string | null; amount: number | null } {
  const object = event.data.object as {
    id?: string;
    amount?: number;
    payment_intent?: string | { id?: string } | null;
  };
  if (event.type.startsWith('payment_intent.')) {
    return {
      id: object.id ?? null,
      amount: typeof object.amount === 'number' ? object.amount : null,
    };
  }
  if (event.type === 'charge.refunded') {
    const paymentIntent =
      typeof object.payment_intent === 'string' ? object.payment_intent : object.payment_intent?.id;
    return {
      id: paymentIntent ?? null,
      amount: typeof object.amount === 'number' ? object.amount : null,
    };
  }
  return { id: null, amount: null };
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  const verified = verifyStripeSignature({
    rawBody,
    signature: req.headers.get('stripe-signature'),
    secret: process.env.STRIPE_WEBHOOK_SECRET,
  });
  if (!verified.ok) {
    return NextResponse.json({ error: verified.error }, { status: verified.status });
  }
  const payment = paymentFromEvent(verified.event);
  const result = await getRuntime().engine.ingestStripeEvent({
    eventId: verified.event.id,
    type: verified.event.type,
    paymentIntentId: payment.id,
    amountCents: payment.amount,
    now: new Date(),
  });
  if (!result.duplicate && result.applied) await drainOutbox();
  const metadata = (
    verified.event.data.object as { metadata?: { gift_order_id?: string } }
  ).metadata;
  if (
    verified.event.type === 'payment_intent.succeeded' &&
    metadata?.gift_order_id &&
    payment.id &&
    payment.amount != null
  ) {
    const issued = await getGiftLedger().issueFromPayment({
      eventId: verified.event.id,
      paymentIntentId: payment.id,
      amountCents: payment.amount,
      orderId: metadata.gift_order_id,
    });
    if (issued.card) {
      const order = getGiftLedger().getOrder(metadata.gift_order_id);
      logInfo('gift card email intent', {
        orderId: metadata.gift_order_id,
        to: order?.recipientEmail || order?.buyerEmail || null,
        provider: 'off',
      });
    }
  }
  logInfo('stripe webhook stored', { eventId: verified.event.id, duplicate: result.duplicate });
  return NextResponse.json({ received: true, duplicate: result.duplicate });
}
