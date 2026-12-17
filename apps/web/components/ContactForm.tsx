'use client';

import { useState } from 'react';
import { cardClass, fieldClass, pillClass } from './design';

export function ContactForm({ topic }: { topic: string }) {
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  return (
    <form
      className={`${cardClass} grid gap-3`}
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
        <input className={fieldClass} name="name" required autoComplete="name" />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Email
        <input className={fieldClass} name="email" type="email" required autoComplete="email" />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Phone
        <input className={fieldClass} name="phone" type="tel" autoComplete="tel" />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Message
        <textarea className={`${fieldClass} min-h-28 py-3`} name="message" required />
      </label>
      <label className="absolute left-[-9999px]" aria-hidden="true">
        Company website
        <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </label>
      <button className={`${pillClass} disabled:opacity-50`} type="submit" disabled={pending}>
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
