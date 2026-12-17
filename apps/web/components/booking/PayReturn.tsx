'use client';

import { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';

/** After a bank redirect, send the customer on only when the test intent succeeded or is processing. */
export function PayReturn({ publishableKey }: { publishableKey: string | null }) {
  const [message, setMessage] = useState('Checking the test payment…');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const bookingId = params.get('bookingId');
    const clientSecret = params.get('payment_intent_client_secret');
    if (!publishableKey || !bookingId || !clientSecret) {
      setMessage('This payment could not be checked.');
      return;
    }
    void loadStripe(publishableKey).then(async (stripe) => {
      if (!stripe) {
        setMessage('This payment could not be checked.');
        return;
      }
      const result = await stripe.retrievePaymentIntent(clientSecret);
      const status = result.paymentIntent?.status;
      if (status !== 'succeeded' && status !== 'processing') {
        setMessage('The test payment is not complete. Go back and try again.');
        return;
      }
      const raw = sessionStorage.getItem('bam_requested');
      if (raw) {
        const saved = JSON.parse(raw) as { bookingId?: string; bankProcessing?: boolean };
        if (saved.bookingId === bookingId) {
          sessionStorage.setItem(
            'bam_requested',
            JSON.stringify({ ...saved, bankProcessing: status === 'processing' }),
          );
        }
      }
      window.location.replace(`/book/requested/${bookingId}`);
    });
  }, [publishableKey]);

  return (
    <main id="content" className="min-h-screen bg-cream px-4 py-10 text-ink">
      <p className="font-sans text-sm">{message}</p>
    </main>
  );
}
