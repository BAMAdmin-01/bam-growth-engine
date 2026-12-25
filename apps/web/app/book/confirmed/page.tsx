'use client';

import { useEffect, useState } from 'react';
import { policies } from '@bam/db/catalog';

interface Summary {
  status: string;
  serviceName: string;
  windowLabel: string;
  placeholderDeposit: boolean;
  depositStatus: string | null;
}

export default function ConfirmedPage() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem('bam_confirmation');
    if (!raw) {
      setMissing(true);
      return;
    }
    const saved = JSON.parse(raw) as { bookingId?: string; token?: string };
    if (!saved.bookingId || !saved.token) {
      setMissing(true);
      return;
    }
    void fetch('/api/payments/reconcile', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ bookingId: saved.bookingId, confirmationToken: saved.token }),
    })
      .then(async (response) => {
        if (!response.ok) {
          setMissing(true);
          return;
        }
        setSummary((await response.json()) as Summary);
      })
      .catch(() => setMissing(true));
  }, []);

  return (
    <main id="content" className="mx-auto max-w-xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">Booking</p>
      <h1 className="mt-2 font-serif text-4xl">You’re on the list for that window.</h1>
      {summary ? (
        <div className="mt-6 rounded-3xl border border-line bg-paper p-5">
          <p className="text-sm uppercase tracking-wide text-ink/60">{summary.status}</p>
          <p className="mt-2 font-serif text-2xl">{summary.serviceName}</p>
          <p className="mt-1">{summary.windowLabel}</p>
          <p className="mt-3 text-sm">
            Deposit: {summary.depositStatus ?? 'pending'}
            {summary.placeholderDeposit ? ' · $1.00 placeholder, not BAM’s price' : ''}
          </p>
          <p className="mt-3 text-sm">{policies.payment}</p>
        </div>
      ) : null}
      {missing ? (
        <p className="mt-6 text-sm">
          This browser does not have the booking receipt. Look it up on{' '}
          <a className="font-semibold text-pine underline" href="/my-booking">
            my booking
          </a>{' '}
          with the email you used.
        </p>
      ) : null}
      {!summary && !missing ? <p className="mt-6 text-sm">Checking the payment…</p> : null}
    </main>
  );
}
