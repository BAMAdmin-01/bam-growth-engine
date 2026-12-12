'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { policies } from '@bam/db/catalog';
import { reviewLines } from '@bam/db/reviews';
import { GoogleRatingLink, ReviewQuote } from '@/components/Reviews';
import { TrustStrip } from '@/components/TrustStrip';
import { StripePay } from './StripePay';

interface Choice {
  id: string;
  name: string;
  summary: string;
  priceLabel?: string;
}

interface SizeChoice {
  id: string;
  name: string;
  description: string;
}

interface WindowChoice {
  start: string;
  end: string;
  label: string;
  available: boolean;
}

interface DayChoice {
  date: string;
  windows: WindowChoice[];
}

const steps = ['Service', 'ZIP', 'Vehicle', 'Add-ons', 'Time', 'Contact', 'Deposit'];

function uuid(): string {
  return crypto.randomUUID();
}

export function BookingWizard({
  packages,
  addons,
  sizes,
  initialServiceId,
  initialSizeId,
  quotePrices,
  stripeMode,
  publishableKey,
}: {
  packages: Choice[];
  addons: Array<Choice & { priceLabel: string }>;
  sizes: SizeChoice[];
  initialServiceId: string | null;
  initialSizeId: SizeChoice['id'] | null;
  quotePrices: Record<string, Partial<Record<SizeChoice['id'], number | null>>>;
  stripeMode: 'mock' | 'test' | 'refused';
  publishableKey: string | null;
}) {
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState(initialServiceId);
  const [sizeId, setSizeId] = useState<SizeChoice['id'] | null>(initialSizeId);
  const [addonIds, setAddonIds] = useState<string[]>([]);
  const [zip, setZip] = useState('');
  const [zipMessage, setZipMessage] = useState<string | null>(null);
  const [zipOk, setZipOk] = useState(false);
  const [zipChecked, setZipChecked] = useState(false);
  const [days, setDays] = useState<DayChoice[]>([]);
  const [hold, setHold] = useState<{
    id: string;
    expiresAt: string;
    start: string;
    end: string;
    label: string;
  } | null>(null);
  const [sessionId] = useState(uuid);
  const [idempotencyKey] = useState(uuid);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [booking, setBooking] = useState<{
    id: string;
    token: string;
    placeholder: boolean;
  } | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentMode, setPaymentMode] = useState(stripeMode);
  const [sms, setSms] = useState(false);

  useEffect(() => {
    document.getElementById('step-title')?.focus();
  }, [step]);

  const service = packages.find((item) => item.id === serviceId) ?? null;
  const size = sizes.find((item) => item.id === sizeId) ?? null;

  const secondsLeft = useHoldCountdown(hold?.expiresAt ?? null);

  async function post(url: string, body: unknown) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    const payload = (await response.json()) as Record<string, unknown>;
    if (!response.ok) {
      throw new Error(typeof payload.message === 'string' ? payload.message : 'Request failed');
    }
    return payload;
  }

  async function checkZip(event?: FormEvent) {
    event?.preventDefault();
    setPending(true);
    setError(null);
    try {
      const payload = await post('/api/availability', { zip });
      setZipChecked(true);
      setZipMessage(typeof payload.message === 'string' ? payload.message : null);
      setDays(Array.isArray(payload.days) ? (payload.days as DayChoice[]) : []);
      setZipOk(true);
      setStep(2);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not check that ZIP.');
    } finally {
      setPending(false);
    }
  }

  async function pickWindow(window: WindowChoice) {
    if (!serviceId || !sizeId) return;
    setPending(true);
    setError(null);
    try {
      if (hold) {
        await post('/api/holds/release', { holdId: hold.id, sessionId });
      }
      const payload = await post('/api/holds', {
        sessionId,
        zip,
        serviceId,
        sizeClassId: sizeId,
        addonIds,
        start: window.start,
        end: window.end,
      });
      setHold({
        id: String(payload.holdId),
        expiresAt: String(payload.expiresAt),
        start: String(payload.start),
        end: String(payload.end),
        label: String(payload.label),
      });
      setStep(5);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'That window is gone.');
    } finally {
      setPending(false);
    }
  }

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hold || !serviceId || !sizeId) return;
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError(null);
    try {
      const payload = await post('/api/bookings', {
        idempotencyKey,
        holdId: hold.id,
        sessionId,
        serviceId,
        sizeClassId: sizeId,
        addonIds,
        zip,
        contact: {
          firstName: form.get('firstName'),
          lastName: form.get('lastName'),
          email: form.get('email'),
          phone: form.get('phone'),
          addressLine1: form.get('address'),
          city: form.get('city'),
          accessInstructions: form.get('accessInstructions'),
          smsConsent: sms,
          companyWebsite: form.get('companyWebsite'),
        },
      });
      if (payload.ignored === true) {
        setError('We could not start that booking.');
        return;
      }
      const created = {
        id: String(payload.bookingId),
        token: String(payload.confirmationToken),
        placeholder: payload.placeholderDeposit === true,
      };
      setBooking(created);
      sessionStorage.setItem(
        'bam_confirmation',
        JSON.stringify({ bookingId: created.id, token: created.token }),
      );
      const intent = await post('/api/payments/intent', {
        bookingId: created.id,
        confirmationToken: created.token,
      });
      setClientSecret(typeof intent.clientSecret === 'string' ? intent.clientSecret : null);
      if (intent.mode === 'test' || intent.mode === 'mock' || intent.mode === 'refused') {
        setPaymentMode(intent.mode);
      }
      setStep(6);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not save those details.');
    } finally {
      setPending(false);
    }
  }

  async function finishMock() {
    if (!booking) return;
    setPending(true);
    setError(null);
    try {
      await post('/api/payments/mock-confirm', {
        bookingId: booking.id,
        confirmationToken: booking.token,
      });
      window.location.assign('/book/confirmed');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The test deposit did not go through.');
      setPending(false);
    }
  }

  const summary = useMemo(
    () => [service?.name, size?.name, hold?.label].filter(Boolean).join(' · '),
    [service, size, hold],
  );
  const depositLabel = useMemo(() => {
    const amount = serviceId && sizeId ? quotePrices[serviceId]?.[sizeId] : null;
    const rules = `${policies.deposit} ${policies.payment} ${policies.cancellation}`;
    if (typeof amount !== 'number') return rules;
    const deposit = Math.round((amount * policies.depositPercent) / 100);
    const dollars = (cents: number) => `$${(cents / 100).toFixed(2)}`;
    return `A 25% deposit on ${dollars(amount)} is ${dollars(deposit)}. ${rules}`;
  }, [quotePrices, serviceId, sizeId]);

  return (
    <main id="content" data-section="ease" className="mx-auto max-w-xl px-4 py-8">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
        Step {step + 1} of {steps.length}
      </p>
      <ol className="mt-3 flex flex-wrap gap-2" aria-label="Booking steps">
        {steps.map((label, index) => (
          <li
            key={label}
            aria-current={index === step ? 'step' : undefined}
            className={`rounded-full px-3 py-1 text-xs ${index === step ? 'bg-pine text-paper' : 'bg-paper text-ink/60'}`}
          >
            {label}
          </li>
        ))}
      </ol>
      <h1 id="step-title" tabIndex={-1} className="mt-6 font-serif text-4xl outline-none">
        {steps[step]}
      </h1>
      {zipMessage && step > 1 ? <p className="mt-3 text-sm">{zipMessage}</p> : null}
      <TrustStrip compact />
      <div className="mt-3" data-section="social-proof">
        <GoogleRatingLink />
      </div>
      <ReviewQuote author={reviewLines.easyBooking.author} text={reviewLines.easyBooking.text} />
      {error ? (
        <p role="alert" className="mt-4 rounded-2xl bg-clay/10 px-4 py-3 text-sm text-clay">
          {error}
        </p>
      ) : null}
      {hold && step < 6 ? (
        <p className="mt-4 text-sm">
          Window held{secondsLeft !== null ? ` for ${secondsLeft}` : ''}: {hold.label}
        </p>
      ) : null}

      {step === 0 ? (
        <ChoiceList
          items={packages}
          selected={serviceId}
          onSelect={(id) => {
            setServiceId(id);
            setStep(1);
          }}
        />
      ) : null}

      {step === 2 ? (
        <div>
          <p className="mt-2 text-sm text-ink/70">
            Price changes with the size. A truck is not always the same as an SUV.
          </p>
          <ChoiceList
            items={sizes.map((item) => ({
              id: item.id,
              name: item.name,
              summary: item.description,
            }))}
            selected={sizeId}
            onSelect={(id) => {
              setSizeId(id);
              setStep(3);
            }}
          />
        </div>
      ) : null}

      {step === 3 ? (
        <div>
          <p className="mt-2 text-sm text-ink/70">
            Add-ons are optional. The price shown is the same for every size.
          </p>
          <ul className="mt-4 grid gap-3">
            {addons.map((addon) => {
              const on = addonIds.includes(addon.id);
              return (
                <li key={addon.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    className={`w-full rounded-2xl border p-4 text-left ${on ? 'border-pine bg-pine text-paper' : 'border-line bg-paper'}`}
                    onClick={() =>
                      setAddonIds((current) =>
                        current.includes(addon.id)
                          ? current.filter((id) => id !== addon.id)
                          : [...current, addon.id],
                      )
                    }
                  >
                    <span className="block font-semibold">{addon.name}</span>
                    <span className="mt-1 block text-sm opacity-80">{addon.summary}</span>
                    <span className="mt-2 block text-xs font-semibold uppercase tracking-wide">
                      {addon.priceLabel}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className="mt-4 min-h-12 w-full rounded-full bg-pine font-semibold text-paper"
            onClick={() => setStep(4)}
            data-cta="continue-addons"
          >
            Continue
          </button>
        </div>
      ) : null}

      {step === 1 ? (
        <form className="mt-4 grid gap-3" onSubmit={checkZip}>
          <p className="text-sm text-ink/75">
            We come to the driveway and bring water and power. You do not hook up a hose.
          </p>
          <label className="grid gap-1 text-sm font-semibold">
            ZIP code
            <input
              className="min-h-12 rounded-xl border border-line bg-paper px-3 font-normal"
              inputMode="numeric"
              autoComplete="postal-code"
              value={zip}
              onChange={(event) => setZip(event.target.value)}
              required
            />
          </label>
          <button
            className="min-h-12 rounded-full bg-pine font-semibold text-paper"
            type="submit"
            disabled={pending}
          >
            {pending ? 'Checking…' : 'Check this ZIP'}
          </button>
          {zipMessage ? <p className="text-sm">{zipMessage}</p> : null}
          {zipChecked && !zipOk ? <Waitlist zip={zip} /> : null}
        </form>
      ) : null}

      {step === 4 ? (
        <div className="mt-4 grid gap-4">
          {days.length === 0 ? <p>No open windows in the next two weeks.</p> : null}
          {days.map((day) => (
            <div key={day.date}>
              <h2 className="text-sm font-semibold">{day.date}</h2>
              <div className="mt-2 grid gap-2">
                {day.windows.map((window) => (
                  <button
                    key={window.start}
                    type="button"
                    disabled={!window.available || pending}
                    className="min-h-12 rounded-2xl border border-line bg-paper px-4 text-left disabled:opacity-40"
                    onClick={() => pickWindow(window)}
                  >
                    {window.label}
                    {window.available ? '' : ' · taken'}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {step === 5 ? (
        <form className="mt-4 grid gap-3" onSubmit={submitContact}>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="First name" name="firstName" autoComplete="given-name" />
            <Field label="Last name" name="lastName" autoComplete="family-name" />
          </div>
          <Field label="Email" name="email" type="email" autoComplete="email" />
          <Field label="Mobile phone" name="phone" type="tel" autoComplete="tel" />
          <Field label="Street address" name="address" autoComplete="street-address" />
          <Field label="City" name="city" autoComplete="address-level2" />
          <label className="grid gap-1 text-sm font-semibold">
            Access instructions, optional
            <textarea
              name="accessInstructions"
              maxLength={400}
              rows={3}
              autoComplete="off"
              className="rounded-xl border border-line bg-paper px-3 py-2 font-normal"
              placeholder="Gate code, where the keys are, or where to park"
            />
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              className="mt-1"
              checked={sms}
              onChange={(event) => setSms(event.target.checked)}
            />
            <span>Text me about this visit. Reply STOP to opt out.</span>
          </label>
          <label className="absolute left-[-9999px]" aria-hidden="true">
            Company website
            <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
          </label>
          <button
            className="min-h-12 rounded-full bg-pine font-semibold text-paper"
            disabled={pending}
            type="submit"
          >
            {pending ? 'Saving…' : 'Continue to deposit'}
          </button>
        </form>
      ) : null}

      {step === 6 ? (
        <div className="mt-4 grid gap-4">
          <p className="rounded-2xl bg-paper p-4 text-sm">{summary}</p>
          <p className="border border-clay/40 bg-paper p-4 text-sm">
            {depositLabel} The card on this preview is charged $1.00 in test mode. That $1.00 is not
            the 25% deposit. Card numbers stay with Stripe.
          </p>
          <p className="text-sm">{policies.guarantee}</p>
          {paymentMode === 'refused' ? (
            <p role="alert">A live Stripe key was refused. Use test-mode keys.</p>
          ) : null}
          {paymentMode === 'mock' ? (
            <button
              type="button"
              className="min-h-12 rounded-full bg-pine font-semibold text-paper"
              onClick={finishMock}
              disabled={pending}
            >
              {pending ? 'Recording…' : 'Place the $1.00 test deposit'}
            </button>
          ) : null}
          {paymentMode === 'test' && publishableKey && clientSecret ? (
            <StripePay
              publishableKey={publishableKey}
              clientSecret={clientSecret}
              onPaid={() => window.location.assign('/book/confirmed')}
            />
          ) : null}
        </div>
      ) : null}

      {step > 0 && step < 6 ? (
        <button
          type="button"
          className="mt-6 text-sm font-semibold text-pine underline"
          onClick={() => setStep((value) => value - 1)}
        >
          Back
        </button>
      ) : null}
    </main>
  );
}

function ChoiceList({
  items,
  selected,
  onSelect,
}: {
  items: Choice[];
  selected: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <ul className="mt-4 grid gap-3">
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            aria-pressed={selected === item.id}
            className={`w-full rounded-2xl border p-4 text-left ${selected === item.id ? 'border-pine bg-pine text-paper' : 'border-line bg-paper'}`}
            onClick={() => onSelect(item.id)}
          >
            <span className="block font-semibold">{item.name}</span>
            <span className="mt-1 block text-sm opacity-80">{item.summary}</span>
            {item.priceLabel ? (
              <span className="mt-2 block text-xs font-semibold uppercase tracking-wide">
                {item.priceLabel}
              </span>
            ) : null}
          </button>
        </li>
      ))}
    </ul>
  );
}

function Field({
  label,
  name,
  type = 'text',
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="grid gap-1 text-sm font-semibold">
      {label}
      <input
        className="min-h-12 rounded-xl border border-line bg-paper px-3 font-normal"
        name={name}
        type={type}
        autoComplete={autoComplete}
        required
      />
    </label>
  );
}

function Waitlist({ zip }: { zip: string }) {
  const [note, setNote] = useState<string | null>(null);
  return (
    <form
      className="grid gap-2 rounded-2xl border border-dashed border-line p-3"
      onSubmit={async (event) => {
        event.preventDefault();
        const email = new FormData(event.currentTarget).get('email');
        const response = await fetch('/api/waitlist', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            zip,
            email,
            companyWebsite: new FormData(event.currentTarget).get('companyWebsite'),
          }),
        });
        const body = (await response.json()) as { message?: string };
        setNote(body.message ?? 'Saved. We will use it only if service opens in that ZIP.');
      }}
    >
      <p className="text-sm">Not on the list yet? Leave an email.</p>
      <input
        className="min-h-11 rounded-xl border border-line px-3"
        type="email"
        name="email"
        required
        placeholder="Email"
      />
      <input
        className="absolute left-[-9999px]"
        name="companyWebsite"
        tabIndex={-1}
        aria-hidden="true"
      />
      <button className="min-h-11 rounded-full border border-ink/20" type="submit">
        Save my ZIP
      </button>
      {note ? (
        <p role="status" className="text-sm">
          {note}
        </p>
      ) : null}
    </form>
  );
}

function useHoldCountdown(expiresAt: string | null): string | null {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!expiresAt) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [expiresAt]);
  if (!expiresAt) return null;
  const left = Math.max(0, Math.round((new Date(expiresAt).getTime() - now) / 1000));
  const minutes = Math.floor(left / 60);
  const seconds = left % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}
