'use client';

import { useMemo, useState } from 'react';
import { Elements, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

function Inner({ onPaid, payLabel }: { onPaid: () => void; payLabel: string }) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  return (
    <form
      className="grid gap-4"
      onSubmit={async (event) => {
        event.preventDefault();
        if (!stripe || !elements) return;
        setPending(true);
        setError(null);
        const result = await stripe.confirmPayment({
          elements,
          confirmParams: { return_url: `${window.location.origin}/book/confirmed` },
          redirect: 'if_required',
        });
        if (result.error) {
          setError(result.error.message ?? 'The test card was not accepted.');
          setPending(false);
          return;
        }
        onPaid();
      }}
    >
      <PaymentElement />
      {error ? (
        <p role="alert" className="text-sm text-clay">
          {error}
        </p>
      ) : null}
      <button
        className="min-h-14 w-full rounded-full bg-clay text-base font-semibold text-paper disabled:opacity-40"
        type="submit"
        disabled={!stripe || pending}
      >
        {pending ? 'Checking the card…' : payLabel}
      </button>
    </form>
  );
}

export function StripePay({
  publishableKey,
  clientSecret,
  onPaid,
  payLabel,
}: {
  publishableKey: string;
  clientSecret: string;
  onPaid: () => void;
  payLabel: string;
}) {
  const stripePromise = useMemo(() => loadStripe(publishableKey), [publishableKey]);
  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <Inner onPaid={onPaid} payLabel={payLabel} />
    </Elements>
  );
}
