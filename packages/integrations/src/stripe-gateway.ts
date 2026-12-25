import { randomUUID } from 'node:crypto';
import Stripe from 'stripe';

export type StripeMode = 'mock' | 'test';

export function stripeMode(secret: string | undefined): StripeMode | 'refused' {
  if (!secret) return 'mock';
  if (
    secret.startsWith('sk_live_') ||
    secret.startsWith('rk_live_') ||
    secret.startsWith('pk_live_')
  ) {
    return 'refused';
  }
  if (secret.startsWith('sk_test_') || secret.startsWith('rk_test_')) return 'test';
  return 'mock';
}

export function publishableMode(key: string | undefined): 'mock' | 'test' | 'refused' {
  if (!key) return 'mock';
  if (key.startsWith('pk_live_')) return 'refused';
  if (key.startsWith('pk_test_')) return 'test';
  return 'mock';
}

export interface DepositIntent {
  id: string;
  clientSecret: string;
  amountCents: number;
  livemode: false;
}

export class MockStripe {
  private intents = new Map<string, DepositIntent>();
  private customers = new Map<string, string>();

  async createCustomer(idempotencyKey: string): Promise<string> {
    const existing = this.customers.get(idempotencyKey);
    if (existing) return existing;
    const id = `cus_mock_${idempotencyKey.replace(/[^a-zA-Z0-9_]/g, '').slice(0, 24)}`;
    this.customers.set(idempotencyKey, id);
    return id;
  }

  async createDepositIntent(input: {
    amountCents: number;
    idempotencyKey: string;
    bookingId: string;
  }): Promise<DepositIntent> {
    if (!input.idempotencyKey.startsWith('dep_')) {
      throw new Error('deposit idempotency key must start with dep_');
    }
    const existing = this.intents.get(input.idempotencyKey);
    if (existing) {
      if (existing.amountCents !== input.amountCents) {
        throw new Error('idempotency_mismatch');
      }
      return existing;
    }
    const id = `pi_mock_${randomUUID()}`;
    const created: DepositIntent = {
      id,
      clientSecret: `${id}_secret_mock`,
      amountCents: input.amountCents,
      livemode: false,
    };
    this.intents.set(input.idempotencyKey, created);
    return created;
  }
}

export function bankAccountRejected(error: unknown): boolean {
  const message =
    error && typeof error === 'object' && 'message' in error
      ? String((error as { message: unknown }).message)
      : '';
  return /us_bank_account/i.test(message);
}

export async function createTestDepositIntent(
  secretKey: string,
  input: {
    amountCents: number;
    idempotencyKey: string;
    bookingId: string;
    stripeCustomerId: string;
  },
): Promise<DepositIntent> {
  const stripe = new Stripe(secretKey);
  const create = (types: Array<'card' | 'us_bank_account'>, idempotencyKey: string) =>
    stripe.paymentIntents.create(
      {
        amount: input.amountCents,
        currency: 'usd',
        customer: input.stripeCustomerId,
        setup_future_usage: 'off_session',
        allowed_payment_method_types: types,
        metadata: { booking_id: input.bookingId },
      },
      { idempotencyKey },
    );
  let intent;
  try {
    intent = await create(['card', 'us_bank_account'], input.idempotencyKey);
  } catch (error) {
    if (!bankAccountRejected(error)) throw error;
    intent = await create(['card'], `${input.idempotencyKey}_card`);
  }
  if (intent.livemode) {
    throw new Error('Refusing a live-mode PaymentIntent');
  }
  if (!intent.client_secret) throw new Error('Stripe did not return a client secret');
  return {
    id: intent.id,
    clientSecret: intent.client_secret,
    amountCents: intent.amount,
    livemode: false,
  };
}

export async function cancelTestPaymentIntent(
  secretKey: string,
  paymentIntentId: string,
): Promise<void> {
  if (!paymentIntentId.startsWith('pi_') || paymentIntentId.startsWith('pi_mock')) return;
  const stripe = new Stripe(secretKey);
  const intent = await stripe.paymentIntents.retrieve(paymentIntentId);
  if (intent.livemode) throw new Error('Refusing a live-mode PaymentIntent');
  if (intent.status === 'succeeded' || intent.status === 'canceled' || intent.status === 'processing') {
    return;
  }
  await stripe.paymentIntents.cancel(paymentIntentId);
}

export async function createTestCustomer(
  secretKey: string,
  input: { idempotencyKey: string; email: string; name: string },
): Promise<string> {
  const stripe = new Stripe(secretKey);
  const customer = await stripe.customers.create(
    { email: input.email, name: input.name },
    { idempotencyKey: input.idempotencyKey },
  );
  if (customer.livemode) throw new Error('Refusing a live-mode Stripe customer');
  return customer.id;
}

export function verifyStripeSignature(input: {
  rawBody: string;
  signature: string | null;
  secret: string | undefined;
}):
  | { ok: true; event: Stripe.Event }
  | { ok: false; status: 400 | 503; error: 'invalid_signature' | 'webhook_not_configured' } {
  if (!input.secret) return { ok: false, status: 503, error: 'webhook_not_configured' };
  if (!input.signature) return { ok: false, status: 400, error: 'invalid_signature' };
  try {
    const event = Stripe.webhooks.constructEvent(input.rawBody, input.signature, input.secret);
    return { ok: true, event };
  } catch {
    return { ok: false, status: 400, error: 'invalid_signature' };
  }
}
