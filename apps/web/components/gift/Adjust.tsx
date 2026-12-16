'use client';

import { useState } from 'react';

export function GiftAdjust({ cardId }: { cardId: string }) {
  const [reason, setReason] = useState('');
  const [delta, setDelta] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  async function send(action: 'adjust' | 'void') {
    const response = await fetch('/api/admin/gift-cards', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        cardId,
        action,
        reason,
        deltaCents: Number(delta),
      }),
    });
    if (!response.ok) {
      setMessage('That change was not saved. Add a reason and a whole-cent amount.');
      return;
    }
    window.location.reload();
  }

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <input
        className="min-h-11 rounded-2xl border border-line px-3"
        aria-label="Reason"
        value={reason}
        onChange={(event) => setReason(event.target.value)}
      />
      <input
        className="min-h-11 w-28 rounded-2xl border border-line px-3"
        aria-label="Adjustment in cents"
        value={delta}
        onChange={(event) => setDelta(event.target.value)}
      />
      <button
        type="button"
        className="min-h-11 rounded-full bg-pine px-4 text-sm font-semibold text-paper"
        onClick={() => void send('adjust')}
      >
        Adjust
      </button>
      <button
        type="button"
        className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold"
        onClick={() => void send('void')}
      >
        Void
      </button>
      {message ? <p className="text-sm text-clay">{message}</p> : null}
    </div>
  );
}
