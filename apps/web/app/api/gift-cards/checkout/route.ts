import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { giftAmountOk, getGiftLedger, normalizeEmail, normalizeGiftCertificate } from '@bam/booking-core';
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

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'gift'), 10)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  if (!body) return errorBody('invalid', 400);
  const amountCents = Number(body.amountCents);
  if (!giftAmountOk(amountCents)) return errorBody('invalid', 400);
  const buyerName = asString(body.buyerName).trim();
  const buyerEmail = normalizeEmail(asString(body.buyerEmail)) ?? '';
  if (!buyerName || !buyerEmail) return errorBody('invalid_contact', 400);
  const sendToSelf = body.sendToSelf === true;
  const recipientName = sendToSelf ? buyerName : asString(body.recipientName).trim();
  const recipientEmail = sendToSelf
    ? buyerEmail
    : (normalizeEmail(asString(body.recipientEmail)) ?? buyerEmail);
  const deliverOn = asString(body.deliverOn).trim();
  const certificateResult = normalizeGiftCertificate({
    wantsPersonalizedCertificate: body.wantsPersonalizedCertificate === true,
    occasion: asString(body.certificateOccasion),
    occasionOther: asString(body.certificateOccasionOther),
    to: asString(body.certificateTo) || recipientName,
    from: asString(body.certificateFrom) || buyerName,
    details: asString(body.certificateDetails),
  });
  if (!certificateResult.ok) return errorBody('invalid_certificate', 400);
  const order = getGiftLedger().createOrder({
    id: randomUUID(),
    amountCents,
    buyerName,
    buyerEmail,
    recipientName,
    recipientEmail,
    message: asString(body.message).trim().slice(0, 280),
    deliverOn: /^\d{4}-\d{2}-\d{2}$/.test(deliverOn) ? deliverOn : null,
    certificate: certificateResult.certificate,
  });
  const mode = stripeMode(process.env.STRIPE_SECRET_KEY);
  if (mode === 'refused') return errorBody('live_key_refused', 503);
  if (mode !== 'test') {
    return NextResponse.json({ mode: 'mock', orderId: order.id, amountCents });
  }
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? '');
  const intent = await stripe.paymentIntents.create(
    {
      amount: amountCents,
      currency: 'usd',
      automatic_payment_methods: { enabled: true },
      receipt_email: buyerEmail,
      metadata: {
        gift_order_id: order.id,
        wants_personalized_certificate: order.certificate.wantsPersonalizedCertificate ? 'true' : 'false',
        certificate_occasion: order.certificate.occasion,
        certificate_to: order.certificate.to,
        certificate_from: order.certificate.from,
        certificate_details: order.certificate.details,
      },
    },
    { idempotencyKey: `gift_${order.id}` },
  );
  if (intent.livemode || !intent.client_secret) return errorBody('live_key_refused', 503);
  getGiftLedger().attachIntent(order.id, intent.id);
  return NextResponse.json({
    mode: 'test',
    orderId: order.id,
    amountCents,
    clientSecret: intent.client_secret,
  });
}
