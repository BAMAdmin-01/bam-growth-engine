'use client';

import { useEffect, useState } from 'react';
import { policies } from '@bam/db/catalog';

interface Line {
  service: string;
  vehicle: string;
  addons: string[];
}

interface Recap {
  bookingId: string;
  lines: Line[];
  when: string;
  city: string;
  zip: string;
  totalCents: number | null;
  depositCents: number | null;
  giftCovered: boolean;
  phoneMask: string;
  windowStart: string | null;
  windowEnd: string | null;
  bankProcessing?: boolean;
}

function dollars(cents: number | null): string {
  if (cents == null) return '';
  if (cents % 100 === 0) return `$${cents / 100}`;
  return `$${(cents / 100).toFixed(2)}`;
}

function ics(recap: Recap): string {
  const start = recap.windowStart ? new Date(recap.windowStart) : null;
  const stamp = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const where = [recap.city, recap.zip].filter(Boolean).join(', ');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//BAM Mobile Detailing//Requested appointment//EN',
    'BEGIN:VEVENT',
    start ? `DTSTART:${stamp(start)}` : '',
    'SUMMARY:BAM detail (requested, pending confirmation)',
    'DESCRIPTION:Appointment requested. BAM will confirm within 6 hours.',
    where ? `LOCATION:${where}` : '',
    'STATUS:TENTATIVE',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
    .filter(Boolean)
    .join('\r\n');
}

export default function RequestedPage({ params }: { params: Promise<{ bookingId: string }> }) {
  const [recap, setRecap] = useState<Recap | null>(null);
  const [id, setId] = useState('');

  useEffect(() => {
    void params.then((value) => {
      setId(value.bookingId);
      const raw = sessionStorage.getItem('bam_requested');
      if (!raw) return;
      const saved = JSON.parse(raw) as Recap;
      if (saved.bookingId === value.bookingId) setRecap(saved);
    });
  }, [params]);

  const where = recap ? [recap.city, recap.zip].filter(Boolean).join(', ') : '';

  return (
    <main id="content" className="min-h-screen bg-cream px-4 py-8 text-ink">
      <div className="mx-auto grid w-full max-w-xl gap-4">
        <img src="/brand/logo-mark.webp" alt="BAM Mobile Detailing" width={72} height={62} />
        <h1 className="font-serif text-4xl leading-none sm:text-6xl">Appointment requested!</h1>
        <p className="font-sans text-base">Thank you for choosing BAM Mobile Detailing.</p>
        <p className="text-sm leading-relaxed">
          Your appointment will be confirmed within 6 hours. You&apos;ll receive a text confirmation
          at {recap?.phoneMask ?? '(•••) •••-••••'}.
        </p>
        {recap?.bankProcessing ? (
          <p className="font-sans text-sm">Your bank payment is processing.</p>
        ) : null}
        {recap ? (
          <section className="rounded-3xl bg-pine p-5 text-paper">
            {recap.lines.map((line) => (
              <p key={`${line.service}-${line.vehicle}`} className="mt-2 text-sm first:mt-0">
                <span className="block font-semibold">{line.service}</span>
                <span className="block text-paper/80">{line.vehicle}</span>
                {line.addons.length > 0 ? (
                  <span className="block text-paper/80">{line.addons.join(', ')}</span>
                ) : null}
              </p>
            ))}
            {recap.when ? (
              <p className="mt-3 flex justify-between gap-3 text-sm">
                <span>When</span>
                <span className="text-right">{recap.when}</span>
              </p>
            ) : null}
            {where ? (
              <p className="mt-2 flex justify-between gap-3 text-sm">
                <span>Where</span>
                <span>{where}</span>
              </p>
            ) : null}
            <p className="mt-4 flex items-baseline justify-between">
              <span className="text-sm">Total</span>
              <span className="text-3xl font-semibold text-[#FFF212]">{dollars(recap.totalCents)}</span>
            </p>
            <p className="mt-3 flex justify-between border-t border-white/30 pt-3 text-sm font-semibold">
              <span>{recap.giftCovered ? 'Gift card applied' : 'Deposit'}</span>
              <span>{recap.giftCovered ? dollars(recap.depositCents) : dollars(recap.depositCents)}</span>
            </p>
          </section>
        ) : (
          <p className="text-sm">
            {id
              ? 'This browser does not have the request details. Look the booking up with the email you used.'
              : 'Loading the request…'}
          </p>
        )}
        <ul className="grid gap-1 text-sm">
          <li>24-hour satisfaction guarantee</li>
          <li>You don&apos;t need to be home</li>
        </ul>
        <p className="text-sm">{policies.payment}</p>
        <a
          className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#FFF212] text-base font-semibold text-pine"
          href="/"
        >
          Back to home
        </a>
        {recap?.windowStart ? (
          <button
            type="button"
            className="min-h-11 text-sm font-semibold text-pine underline"
            onClick={() => {
              const file = new Blob([ics(recap)], { type: 'text/calendar' });
              const url = URL.createObjectURL(file);
              const link = document.createElement('a');
              link.href = url;
              link.download = 'bam-detail-requested.ics';
              link.click();
              URL.revokeObjectURL(url);
            }}
          >
            Add to calendar (requested, pending confirmation)
          </button>
        ) : null}
      </div>
    </main>
  );
}
