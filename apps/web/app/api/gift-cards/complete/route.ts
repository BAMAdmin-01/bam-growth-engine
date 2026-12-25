import { NextResponse } from 'next/server';
import { getGiftLedger, logInfo } from '@bam/booking-core';
import { stripeMode } from '@bam/integrations';
import { asRecord, asString, errorBody, readJson, sameOrigin } from '@/lib/http';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (stripeMode(process.env.STRIPE_SECRET_KEY) === 'test') return errorBody('forbidden', 403);
  if (stripeMode(process.env.STRIPE_SECRET_KEY) === 'refused')
    return errorBody('live_key_refused', 503);
  const body = asRecord(await readJson(req));
  if (!body) return errorBody('invalid', 400);
  const orderId = asString(body.orderId);
  const order = getGiftLedger().getOrder(orderId);
  if (!order) return errorBody('not_found', 404);
  const issued = await getGiftLedger().issueFromPayment({
    eventId: `evt_mock_${order.id}`,
    paymentIntentId: `pi_mock_${order.id}`,
    amountCents: order.amountCents,
    orderId: order.id,
  });
  if (!issued.card) return errorBody('invalid', 400);
  logInfo('gift card email intent', {
    orderId: order.id,
    to: order.recipientEmail || order.buyerEmail,
    provider: 'off',
  });
  return NextResponse.json({
    orderId: order.id,
    previewPath: `/gift-cards/sent/${order.id}`,
    code: issued.card.code,
  });
}

export async function GET(req: Request) {
  const orderId = new URL(req.url).searchParams.get('orderId') ?? '';
  const order = getGiftLedger().getOrder(orderId);
  if (!order) return errorBody('not_found', 404);
  const card = order.cardId
    ? getGiftLedger()
        .listCards()
        .find((item) => item.id === order.cardId)
    : null;
  return NextResponse.json({
    issued: Boolean(order.cardId),
    previewPath: order.cardId ? `/gift-cards/sent/${order.id}` : null,
    codeLast4: card?.codeLast4 ?? null,
  });
}
