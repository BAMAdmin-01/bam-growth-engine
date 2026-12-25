'use client';

import { useState } from 'react';
import {
  GIFT_MAX_CENTS,
  GIFT_MIN_CENTS,
  GIFT_OCCASIONS,
  GIFT_PRESET_CENTS,
} from '@bam/booking-core/gift-amounts';
import {
  choiceOffClass,
  choiceOnClass,
  continueButtonClass,
  fieldClass,
  goodToKnowClass,
} from '@/components/design';
import { StripePay } from '@/components/booking/StripePay';

function dollars(cents: number): string {
  return cents % 100 === 0 ? `$${cents / 100}` : `$${(cents / 100).toFixed(2)}`;
}

export function GiftPurchase({
  mode,
  publishableKey,
}: {
  mode: 'mock' | 'test' | 'refused';
  publishableKey: string | null;
}) {
  const [amountCents, setAmountCents] = useState<number>(GIFT_PRESET_CENTS[1]);
  const [custom, setCustom] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [sendToSelf, setSendToSelf] = useState(true);
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [message, setMessage] = useState('');
  const [deliverOn, setDeliverOn] = useState('');
  const [wantsCertificate, setWantsCertificate] = useState(false);
  const [occasion, setOccasion] = useState('');
  const [occasionOther, setOccasionOther] = useState('');
  const [certificateTo, setCertificateTo] = useState('');
  const [certificateFrom, setCertificateFrom] = useState('');
  const [certificateDetails, setCertificateDetails] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  const chosen = custom.trim() ? Math.round(Number(custom) * 100) : amountCents;

  async function start() {
    setError(null);
    if (wantsCertificate && !occasion) {
      setError('Choose an occasion for the certificate.');
      return;
    }
    if (wantsCertificate && occasion === 'Other' && !occasionOther.trim()) {
      setError('Name the occasion for the certificate.');
      return;
    }
    setPending(true);
    const response = await fetch('/api/gift-cards/checkout', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        amountCents: chosen,
        buyerName,
        buyerEmail,
        sendToSelf,
        recipientName,
        recipientEmail,
        message,
        deliverOn,
        wantsPersonalizedCertificate: wantsCertificate,
        certificateOccasion: wantsCertificate ? occasion : '',
        certificateOccasionOther: wantsCertificate ? occasionOther : '',
        certificateTo: wantsCertificate ? certificateTo : '',
        certificateFrom: wantsCertificate ? certificateFrom : '',
        certificateDetails: wantsCertificate ? certificateDetails : '',
      }),
    });
    const payload = (await response.json()) as {
      message?: string;
      mode?: string;
      orderId?: string;
      clientSecret?: string;
    };
    setPending(false);
    if (!response.ok || !payload.orderId) {
      setError(payload.message ?? 'Check the amount and email.');
      return;
    }
    setOrderId(payload.orderId);
    if (payload.mode === 'test' && payload.clientSecret) {
      setClientSecret(payload.clientSecret);
      return;
    }
    const done = await fetch('/api/gift-cards/complete', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ orderId: payload.orderId }),
    });
    const issued = (await done.json()) as { previewPath?: string; message?: string };
    if (!done.ok || !issued.previewPath) {
      setError(issued.message ?? 'The gift card was not issued.');
      return;
    }
    window.location.assign(issued.previewPath);
  }

  return (
    <div className="content-reveal mx-auto grid w-full max-w-xl gap-4 px-4 py-8">
      <h1 className="font-serif text-4xl leading-none sm:text-6xl">Gift cards</h1>
      <p className="font-sans text-base">
        Give a BAM detail. Gift cards never expire.
      </p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Amount">
        {GIFT_PRESET_CENTS.map((cents) => (
          <button
            key={cents}
            type="button"
            role="radio"
            aria-checked={!custom.trim() && amountCents === cents}
            className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
              !custom.trim() && amountCents === cents ? choiceOnClass : choiceOffClass
            }`}
            onClick={() => {
              setCustom('');
              setAmountCents(cents);
            }}
          >
            {dollars(cents)}
          </button>
        ))}
      </div>
      <label className="grid gap-1 text-sm font-semibold">
        Custom amount
        <input
          className={fieldClass}
          inputMode="decimal"
          aria-label="Custom amount"
          placeholder={`${dollars(GIFT_MIN_CENTS)} to ${dollars(GIFT_MAX_CENTS)}`}
          value={custom}
          onChange={(event) => setCustom(event.target.value)}
        />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Your name
        <input
          className={fieldClass}
          autoComplete="name"
          value={buyerName}
          onChange={(event) => setBuyerName(event.target.value)}
        />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Your email
        <input
          className={fieldClass}
          type="email"
          autoComplete="email"
          value={buyerEmail}
          onChange={(event) => setBuyerEmail(event.target.value)}
        />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={sendToSelf}
          onChange={(event) => setSendToSelf(event.target.checked)}
        />
        Send the gift card to me
      </label>
      {sendToSelf ? null : (
        <>
          <label className="grid gap-1 text-sm font-semibold">
            Recipient name
            <input
              className={fieldClass}
              value={recipientName}
              onChange={(event) => setRecipientName(event.target.value)}
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            Recipient email
            <input
              className={fieldClass}
              type="email"
              value={recipientEmail}
              onChange={(event) => setRecipientEmail(event.target.value)}
            />
          </label>
        </>
      )}
      <label className="grid gap-1 text-sm font-semibold">
        Message
        <textarea
          className={`${fieldClass} min-h-24 py-3`}
          maxLength={280}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </label>
      <label className="flex items-start gap-2 text-sm">
        <input
          className="mt-1"
          type="checkbox"
          checked={wantsCertificate}
          onChange={(event) => {
            const checked = event.target.checked;
            setWantsCertificate(checked);
            if (checked) {
              setCertificateTo((current) => current || (sendToSelf ? buyerName : recipientName) || buyerName);
              setCertificateFrom((current) => current || buyerName);
            }
          }}
        />
        <span>
          <span className="font-semibold">Email a personalized gift certificate</span>
          <span className="mt-1 block font-normal text-ink/70">
            We&apos;ll email a printable personalized gift certificate to you or directly to your recipient.
          </span>
        </span>
      </label>
      {wantsCertificate ? (
        <div className="grid gap-4" data-certificate-fields="">
          <label className="grid gap-1 text-sm font-semibold">
            Occasion
            <select
              className={fieldClass}
              value={occasion}
              onChange={(event) => setOccasion(event.target.value)}
            >
              <option value="">Choose an occasion</option>
              {GIFT_OCCASIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          {occasion === 'Other' ? (
            <label className="grid gap-1 text-sm font-semibold">
              Other occasion
              <input
                className={fieldClass}
                value={occasionOther}
                onChange={(event) => setOccasionOther(event.target.value)}
              />
            </label>
          ) : null}
          <label className="grid gap-1 text-sm font-semibold">
            To
            <input
              className={fieldClass}
              value={certificateTo}
              onChange={(event) => setCertificateTo(event.target.value)}
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            From
            <input
              className={fieldClass}
              value={certificateFrom}
              onChange={(event) => setCertificateFrom(event.target.value)}
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            Personal message or special details
            <span className="font-normal text-ink/70">Optional</span>
            <textarea
              className={`${fieldClass} min-h-24 py-3`}
              maxLength={280}
              value={certificateDetails}
              onChange={(event) => setCertificateDetails(event.target.value)}
            />
          </label>
        </div>
      ) : null}
      <label className="grid gap-1 text-sm font-semibold">
        Delivery date
        <span className="font-normal text-ink/70">Optional</span>
        <input
          className={fieldClass}
          type="date"
          value={deliverOn}
          onChange={(event) => setDeliverOn(event.target.value)}
        />
      </label>
      <aside className={goodToKnowClass}>
        <p className="text-xs font-semibold tracking-wide">GOOD TO KNOW</p>
        <p className="mt-2">
          Gift cards never expire and can be used toward any detailing service.
        </p>
      </aside>
      {error ? (
        <p className="text-sm text-clay" role="alert">
          {error}
        </p>
      ) : null}
      {clientSecret && publishableKey ? (
        <StripePay
          publishableKey={publishableKey}
          clientSecret={clientSecret}
          payLabel={`Pay ${dollars(chosen)} →`}
          onPaid={() => {
            if (orderId) window.location.assign(`/gift-cards/sent/${orderId}`);
          }}
        />
      ) : (
        <button
          type="button"
          className={continueButtonClass}
          disabled={pending || mode === 'refused'}
          onClick={() => void start()}
        >
          {pending ? 'Saving…' : `Pay ${dollars(Number.isFinite(chosen) ? chosen : 0)} →`}
        </button>
      )}
      <p className="text-sm">This preview charges a test card only. No live charge is made.</p>
    </div>
  );
}
