'use client';

import { useState } from 'react';

interface Summary {
  serviceName: string;
  windowLabel: string;
  status: string;
  placeholderDeposit: boolean;
}

export default function MyBookingPage() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <main id="content" className="mx-auto max-w-xl px-4 py-12">
      <h1 className="font-serif text-4xl">Find a booking</h1>
      <p className="mt-3 text-sm text-ink/75">
        Use the booking reference from this browser’s confirmation and the same email. We won’t show
        the address or the email back.
      </p>
      <form
        className="mt-6 grid gap-3"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          setError(null);
          const response = await fetch('/api/bookings/lookup', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ bookingId: form.get('bookingId'), email: form.get('email') }),
          });
          const body = (await response.json()) as Summary & { message?: string };
          if (!response.ok) {
            setSummary(null);
            setError(body.message ?? 'No matching booking.');
            return;
          }
          setSummary(body);
        }}
      >
        <label className="grid gap-1 text-sm font-semibold">
          Booking reference
          <input
            className="min-h-12 rounded-xl border border-line px-3 font-normal"
            name="bookingId"
            required
          />
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          Email
          <input
            className="min-h-12 rounded-xl border border-line px-3 font-normal"
            name="email"
            type="email"
            required
          />
        </label>
        <button className="min-h-12 rounded-full bg-pine font-semibold text-paper" type="submit">
          Look up
        </button>
      </form>
      {error ? (
        <p role="alert" className="mt-4 text-sm text-clay">
          {error}
        </p>
      ) : null}
      {summary ? (
        <div className="mt-6 rounded-3xl border border-line bg-paper p-5">
          <p className="font-serif text-2xl">{summary.serviceName}</p>
          <p>{summary.windowLabel}</p>
          <p className="text-sm">Status: {summary.status}</p>
          {summary.placeholderDeposit ? (
            <p className="text-sm">
              The deposit on file is the $1.00 placeholder, not a real BAM price.
            </p>
          ) : null}
        </div>
      ) : null}
    </main>
  );
}
