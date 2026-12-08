'use client';

import { useState } from 'react';

export function ContactForm({ topic }: { topic: string }) {
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  return (
    <form
      className="grid gap-3 rounded-2xl border border-line bg-paper p-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setPending(true);
        const form = new FormData(event.currentTarget);
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            topic,
            name: form.get('name'),
            email: form.get('email'),
            phone: form.get('phone'),
            message: form.get('message'),
            companyWebsite: form.get('companyWebsite'),
          }),
        });
        const body = (await response.json()) as { message?: string };
        setMessage(body.message ?? 'Nothing was sent.');
        setPending(false);
      }}
    >
      <label className="grid gap-1 text-sm font-semibold">
        Name
        <input
          className="min-h-11 rounded-xl border border-line px-3 font-normal"
          name="name"
          required
          autoComplete="name"
        />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Email
        <input
          className="min-h-11 rounded-xl border border-line px-3 font-normal"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Phone
        <input
          className="min-h-11 rounded-xl border border-line px-3 font-normal"
          name="phone"
          type="tel"
          autoComplete="tel"
        />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Message
        <textarea
          className="min-h-28 rounded-xl border border-line px-3 py-2 font-normal"
          name="message"
          required
        />
      </label>
      <label className="absolute left-[-9999px]" aria-hidden="true">
        Company website
        <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </label>
      <button
        className="min-h-11 rounded-full bg-pine px-5 font-semibold text-paper disabled:opacity-50"
        type="submit"
        disabled={pending}
      >
        {pending ? 'Sending…' : 'Send'}
      </button>
      {message ? (
        <p role="status" className="text-sm">
          {message}
        </p>
      ) : null}
    </form>
  );
}
