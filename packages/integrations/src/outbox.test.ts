import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFlags } from './flags';
import { buildUrableJobRequest, dispatchOutboxItem } from './outbox';
import { MockStripe, bankAccountRejected, stripeMode, verifyStripeSignature } from './stripe-gateway';
import Stripe from 'stripe';

describe('integrations', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('defaults every outbound flag to off', () => {
    const flags = readFlags({});
    expect(flags).toEqual({
      urableWriteEnabled: false,
      ghlWriteEnabled: false,
      qboWriteEnabled: false,
      googleAdsUploadEnabled: false,
      metaCapiEnabled: false,
      ga4MpEnabled: false,
    });
  });

  it('does not call the network when dispatching outbox rows', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    const flags = readFlags({ URABLE_WRITE_ENABLED: 'true', GHL_WRITE_ENABLED: 'false' });
    expect(dispatchOutboxItem({ topic: 'urable.create_job' }, flags).reason).toBe(
      'outbound_not_in_this_build',
    );
    expect(dispatchOutboxItem({ topic: 'ghl.upsert_contact' }, flags).reason).toBe('flag_off');
    expect(dispatchOutboxItem({ topic: 'conversions.purchase' }, readFlags({})).reason).toBe(
      'flag_off',
    );
    expect(fetchSpy).not.toHaveBeenCalled();
    const job = buildUrableJobRequest({
      bookingId: 'b1',
      start: '2026-12-10T13:00:00.000Z',
      end: '2026-12-10T15:00:00.000Z',
    });
    expect(job.notes).toBe('BAM booking #b1');
    expect(job.start).toBe(Date.parse('2026-12-10T13:00:00.000Z'));
  });

  it('reuses a mock PaymentIntent for the same idempotency key and refuses live keys', async () => {
    expect(stripeMode(undefined)).toBe('mock');
    expect(stripeMode('sk_test_123')).toBe('test');
    expect(bankAccountRejected({ message: 'The payment method type us_bank_account is invalid' })).toBe(
      true,
    );
    expect(bankAccountRejected({ message: 'card declined' })).toBe(false);
    expect(stripeMode('sk_live_123')).toBe('refused');
    const mock = new MockStripe();
    const first = await mock.createDepositIntent({
      amountCents: 100,
      idempotencyKey: 'dep_booking',
      bookingId: 'booking',
    });
    const second = await mock.createDepositIntent({
      amountCents: 100,
      idempotencyKey: 'dep_booking',
      bookingId: 'booking',
    });
    expect(second.id).toBe(first.id);
    await expect(
      mock.createDepositIntent({
        amountCents: 200,
        idempotencyKey: 'dep_booking',
        bookingId: 'booking',
      }),
    ).rejects.toThrow(/idempotency_mismatch/);
  });

  it('rejects a webhook with a bad signature and accepts a signed one', () => {
    const payload = JSON.stringify({
      id: 'evt_test',
      object: 'event',
      type: 'payment_intent.succeeded',
      data: { object: { id: 'pi_test', object: 'payment_intent', amount: 100 } },
    });
    const secret = 'whsec_test_secret';
    const header = Stripe.webhooks.generateTestHeaderString({ payload, secret });
    const ok = verifyStripeSignature({ rawBody: payload, signature: header, secret });
    expect(ok.ok).toBe(true);
    if (ok.ok) expect(ok.event.id).toBe('evt_test');
    const bad = verifyStripeSignature({
      rawBody: payload,
      signature: header,
      secret: 'whsec_other',
    });
    expect(bad.ok).toBe(false);
    const missing = verifyStripeSignature({
      rawBody: payload,
      signature: header,
      secret: undefined,
    });
    expect(missing.ok).toBe(false);
    if (!missing.ok) expect(missing.status).toBe(503);
  });
});
