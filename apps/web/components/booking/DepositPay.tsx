'use client';

import { useMemo, useState } from 'react';
import {
  Elements,
  ExpressCheckoutElement,
  PaymentElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { continueButtonClass } from '@/components/design';

const appearance = {
  theme: 'stripe' as const,
  variables: {
    colorPrimary: '#364E9B',
    colorBackground: '#ffffff',
    colorText: '#202020',
    colorDanger: '#C82532',
    fontFamily: 'Ubuntu, sans-serif',
    borderRadius: '16px',
  },
};

function Inner({
  bookingId,
  holdOpen,
  onRemember,
  onPaid,
}: {
  bookingId: string;
  holdOpen: boolean;
  onRemember: () => void;
  onPaid: (processing: boolean) => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [wallets, setWallets] = useState<{ applePay: boolean; googlePay: boolean } | null>(null);

  async function finish(processing: boolean) {
    onPaid(processing);
  }

  async function confirm(): Promise<boolean> {
    if (!holdOpen) {
      setError('This hold has ended. Pick a time again.');
      return false;
    }
    if (!stripe || !elements) return false;
    setPending(true);
    setError(null);
    onRemember();
    const result = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/book/pay/return?bookingId=${encodeURIComponent(bookingId)}`,
      },
      redirect: 'if_required',
    });
    if (result.error) {
      setError(result.error.message ?? 'The test payment was not accepted.');
      setPending(false);
      return false;
    }
    const status = result.paymentIntent?.status;
    if (status === 'succeeded') {
      await finish(false);
      return true;
    }
    if (status === 'processing') {
      await finish(true);
      return true;
    }
    setError('The test payment is not complete.');
    setPending(false);
    return false;
  }

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        void confirm();
      }}
    >
      <ExpressCheckoutElement
        options={{
          paymentMethodOrder: ['apple_pay', 'google_pay'],
          paymentMethods: {
            applePay: 'always',
            googlePay: 'always',
            link: 'never',
            paypal: 'never',
            amazonPay: 'never',
          },
          buttonHeight: 48,
          layout: { maxColumns: 1, maxRows: 2 },
        }}
        onReady={(event) => {
          setWallets({
            applePay: event.availablePaymentMethods?.applePay === true,
            googlePay: event.availablePaymentMethods?.googlePay === true,
          });
        }}
        onConfirm={(event) => {
          void confirm().then((ok) => {
            if (!ok) event.paymentFailed({ message: 'The test payment was not accepted.' });
          });
        }}
      />
      <p className="sr-only" data-wallets={wallets ? `${wallets.applePay ? 'apple' : ''}${wallets.googlePay ? ' google' : ''}` : 'pending'}>
        Wallet availability
      </p>
      <PaymentElement
        options={{
          layout: 'tabs',
          paymentMethodOrder: ['card', 'us_bank_account'],
          wallets: { applePay: 'never', googlePay: 'never' },
        }}
      />
      {error ? (
        <p role="alert" className="text-sm text-clay">
          {error}
        </p>
      ) : null}
      <p className="font-sans text-sm">
        This preview charges $1.00 in test mode. That $1.00 is not the 25% deposit.
      </p>
      <button className={continueButtonClass} type="submit" disabled={!stripe || !holdOpen || pending}>
        {pending ? 'Paying…' : 'Pay deposit'}
      </button>
    </form>
  );
}

export function DepositPay({
  mode,
  publishableKey,
  clientSecret,
  bookingId,
  holdOpen,
  onRemember,
  onPaid,
  onMockPay,
}: {
  mode: 'mock' | 'test' | 'refused';
  publishableKey: string | null;
  clientSecret: string | null;
  bookingId: string | null;
  holdOpen: boolean;
  onRemember: () => void;
  onPaid: (processing: boolean) => void;
  onMockPay: () => void;
}) {
  const stripePromise = useMemo(
    () => (publishableKey ? loadStripe(publishableKey) : null),
    [publishableKey],
  );
  if (mode === 'test' && stripePromise && clientSecret && bookingId) {
    return (
      <Elements
        stripe={stripePromise}
        options={{
          clientSecret,
          appearance,
          fonts: [
            {
              cssSrc:
                'https://fonts.googleapis.com/css2?family=Ubuntu:wght@400;500;700&display=swap',
            },
          ],
        }}
      >
        <Inner bookingId={bookingId} holdOpen={holdOpen} onRemember={onRemember} onPaid={onPaid} />
      </Elements>
    );
  }
  return (
    <div className="grid gap-4">
      <p className="font-sans text-sm leading-relaxed">
        {mode === 'refused'
          ? 'A live Stripe key is refused. No payment form is shown.'
          : 'Stripe test keys are not set on this server, so Apple Pay, Google Pay, card, and bank account are not loaded. Nothing is charged.'}
      </p>
      <button
        type="button"
        className={continueButtonClass}
        disabled={!holdOpen || mode === 'refused'}
        onClick={onMockPay}
      >
        Pay deposit
      </button>
    </div>
  );
}
