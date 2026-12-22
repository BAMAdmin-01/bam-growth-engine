'use client';

import { useState } from 'react';
import { cardClass, fieldClass, pillClass } from './design';

export function ZipChecker() {
  const [result, setResult] = useState<string | null>(null);

  return (
    <form
      className={`${cardClass} flex flex-col gap-3 sm:flex-row`}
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
          id="zip-code"
          name="zip"
          inputMode="numeric"
          autoComplete="postal-code"
          className={fieldClass}
          placeholder="40502"
        />
      </label>
      <button className={`${pillClass} sm:self-end`} type="submit">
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
