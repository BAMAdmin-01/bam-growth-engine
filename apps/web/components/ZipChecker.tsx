'use client';

import { useState } from 'react';

export function ZipChecker() {
  const [result, setResult] = useState<string | null>(null);

  return (
    <form
      className="flex flex-col gap-3 rounded-2xl border border-line bg-paper p-4 sm:flex-row"
      onSubmit={async (event) => {
        event.preventDefault();
        const zip = new FormData(event.currentTarget).get('zip');
        const response = await fetch(
          `/api/service-area?zip=${encodeURIComponent(String(zip ?? ''))}`,
        );
        const body = (await response.json()) as { message?: string };
        setResult(body.message ?? 'No result.');
      }}
    >
      <label className="grid flex-1 gap-1 text-sm font-semibold">
        ZIP code
        <input
          name="zip"
          inputMode="numeric"
          autoComplete="postal-code"
          className="min-h-11 rounded-xl border border-line px-3 font-normal"
          placeholder="40502"
        />
      </label>
      <button
        className="min-h-11 rounded-full bg-pine px-5 font-semibold text-paper sm:self-end"
        type="submit"
      >
        Check
      </button>
      {result ? (
        <p role="status" className="text-sm sm:basis-full">
          {result}
        </p>
      ) : null}
    </form>
  );
}
