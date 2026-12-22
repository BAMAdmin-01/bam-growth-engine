'use client';

import Image from 'next/image';
import { AppLink } from '@/components/AppLink';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { addons as catalogAddons, formatPrice, policies, serviceDurationLabel, services as catalogServices } from '@bam/db/catalog';
import { googleReviewCountPhrase, googleReviewLink } from '@bam/db/reviews';
import { formatCents, type SizeClassId } from '@bam/booking-core/quote';
import type { TravelAssessment } from '@bam/booking-core/travel';
import { normalizeEmail, normalizePersonName, normalizePhone } from '@bam/booking-core';
import { addonOfferedWithService, sizeMappedModels } from '@bam/booking-core';
import { addonGroups, addonsInGroup } from '@/lib/addon-groups';
import type { DemoDay, DemoWindow } from '@/lib/demo-availability';
import { demoAvailabilityLabel } from '@/lib/demo-availability';
import { appointmentWhen, arrivalVarianceNote } from '@/lib/arrival-week';
import {
  OTHER_MAKE,
  OTHER_MODEL,
  makesForQuery,
  modelBubbles,
  olderYears,
  popularMakes,
  yearBubbles,
} from '@/lib/vehicle-catalog';
import { serviceStepLayout, servicesInStepOrder } from '@/lib/service-step';
import {
  choiceOffClass,
  choiceOnClass,
  continueButtonClass,
  goodToKnowClass,
} from '@/components/design';
import { DateViews } from './DateViews';
import { Skeleton } from '@/components/Skeleton';
import { DepositPay } from './DepositPay';
import { showPetHairDecline, petHairDeclineNotice } from '@bam/booking-core/recommend';

const card = 'rounded-3xl border border-line bg-paper p-4';
const field =
  'min-h-12 w-full rounded-2xl bg-paper px-4 text-base shadow-[0_8px_24px_rgba(32,32,32,0.06)] outline-none';
const makeTiles = popularMakes.slice(0, 15);

export interface BookVehicle {
  key: string;
  year: number | null;
  make: string;
  makeIsOther: boolean;
  model: string;
  modelIsOther: boolean;
  trim: string;
  sizeId: SizeClassId | null;
  showSizes: boolean;
  petHair: boolean;
  petDeclined: boolean;
  serviceId: string | null;
  addonIds: string[];
}

const stepCopy: Record<string, { title: string; sub: string }> = {
  vehicle: {
    title: 'What are we detailing?',
    sub: 'Pick your make, model and year. We size and price it for you.',
  },
  contact: {
    title: "Who's the detail for?",
    sub: 'We save this when you continue, so you can come back to the booking.',
  },
  service: {
    title: 'Pick a service',
    sub: 'Deluxe is selected for you. Tap another to switch.',
  },
  addons: { title: 'Anything else?', sub: 'Totally optional.' },
  address: {
    title: 'Where should we come?',
    sub: 'The travel fee follows the ZIP, not a pin on a map.',
  },
  time: { title: 'When works?', sub: 'Next open times. Tap one to pick it.' },
  review: {
    title: 'Lock in your detail',
    sub: 'Confirm the details, then pay the 25% deposit to book.',
  },
};

function dollars(cents: number | null | undefined): string {
  if (cents == null) return '';
  if (cents % 100 === 0) return `$${cents / 100}`;
  return formatCents(cents);
}

function feeLine(travel: TravelAssessment | null): string | null {
  if (!travel) return null;
  if (travel.pending || travel.feeCents == null) {
    return 'This ZIP needs a quote for travel. It is not turned away.';
  }
  if (travel.feeCents === 0) return 'No travel fee';
  return `Travel fee ${dollars(travel.feeCents)} for this area`;
}

function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
  if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) return;
  const radios = [
    ...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)'),
  ];
  const index = radios.indexOf(document.activeElement as HTMLButtonElement);
  if (index < 0) return;
  event.preventDefault();
  const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown';
  radios[(index + (forward ? 1 : radios.length - 1)) % radios.length]?.focus();
}

export function BookScreen(props: {
  stepId: string;
  stepIndex: number;
  stepCount: number;
  stepLabel: string;
  vehicles: BookVehicle[];
  active: number;
  setActive: (index: number) => void;
  patch: (index: number, patch: Partial<BookVehicle>) => void;
  setSecond: (on: boolean) => void;
  sizes: Array<{ id: SizeClassId; name: string; description: string }>;
  quoteVan: boolean;
  makeQuery: string;
  setMakeQuery: (value: string) => void;
  makeFocused: boolean;
  setMakeFocused: (value: boolean) => void;
  otherMakeOpen: boolean;
  setOtherMakeOpen: (value: boolean) => void;
  modelQuery: string;
  setModelQuery: (value: string) => void;
  modelFocused: boolean;
  setModelFocused: (value: boolean) => void;
  models: string[];
  modelsLoading: boolean;
  modelsUnavailable: boolean;
  olderOpen: boolean;
  setOlderOpen: (value: boolean) => void;
  chooseMake: (make: string) => void;
  chooseModel: (model: string) => void;
  chooseYear: (year: number) => void;
  contactName: string;
  setContactName: (value: string) => void;
  contactPhone: string;
  setContactPhone: (value: string) => void;
  contactEmail: string;
  setContactEmail: (value: string) => void;
  followUp: boolean;
  setFollowUp: (value: boolean) => void;
  marketing: boolean;
  setMarketing: (value: boolean) => void;
  address: string;
  setAddress: (value: string) => void;
  address2: string;
  setAddress2: (value: string) => void;
  city: string;
  setCity: (value: string) => void;
  region: string;
  setRegion: (value: string) => void;
  addressZip: string;
  onZip: (value: string) => void;
  away: boolean;
  setAway: (value: boolean) => void;
  travel: TravelAssessment | null;
  areaNote: string | null;
  days: DemoDay[];
  daysLoading: boolean;
  picked: DemoWindow | null;
  setPicked: (window: DemoWindow) => void;
  addons: Array<{ id: string; slug: string; name: string; summary: string; priceLabel: string }>;
  selectService: (serviceId: string) => void;
  toggleAddon: (addonId: string, slug: string) => void;
  onSkipAddons: () => void;
  onContinue: () => void;
  onBack: () => void;
  continueDisabled: boolean;
  pending: boolean;
  error: string | null;
  showErrors: boolean;
  quoteSaved: boolean;
  resumeNote: string | null;
  totalCents: number | null;
  depositCents: number | null;
  lines: Array<{ name: string; amountCents: number | null; kind?: 'charge' | 'discount' }>;
  paymentMode: 'mock' | 'test' | 'refused';
  publishableKey: string | null;
  clientSecret: string | null;
  onMockPay: () => void;
  onPaid: (processing?: boolean) => void;
  onRemember: () => void;
  holdExpiresAt: string | null;
  onHoldExpired: () => void;
  onPickAgain: () => void;
  onStartOver: () => void;
  onGiftApplied: (covered: boolean) => void;
  bookingId: string | null;
  confirmationToken: string | null;
}) {
  const copy = stepCopy[props.stepId] ?? stepCopy.vehicle;
  const vehicle = props.vehicles[props.active] ?? props.vehicles[0];
  const [halfOpen, setHalfOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const stepMotion = useRef<'forward' | 'back'>('forward');
  const previousStep = useRef(props.stepIndex);
  const [promoOpen, setPromoOpen] = useState(false);
  const [paying, setPaying] = useState(false);
  const [promo, setPromo] = useState('');
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const continueLabel =
    props.quoteVan && props.stepId === 'vehicle' ? 'Request a quote' : 'Next';
  const showStickyBar = !props.quoteSaved && props.stepId !== 'review';
  const subtotalLabel = props.totalCents == null ? '—' : dollars(props.totalCents);
  if (props.stepIndex !== previousStep.current) {
    stepMotion.current = props.stepIndex > previousStep.current ? 'forward' : 'back';
    previousStep.current = props.stepIndex;
  }

  const sawStep = useRef(false);
  useEffect(() => {
    if (!sawStep.current) {
      sawStep.current = true;
      return;
    }
    setPaying(false);
    document.getElementById('step-heading')?.focus();
  }, [props.stepId]);

  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <p className="border-b border-line bg-paper px-3 py-2 text-center font-sans text-xs leading-snug">
        <span className="inline-block">24hr guarantee</span>
        {' · '}
        <span className="inline-block">You don&apos;t need to be home</span>
        {' · '}
        <span className="inline-block">We bring water, power & equipment</span>
      </p>
      <header className="mx-auto flex w-full max-w-[960px] items-center justify-between gap-3 px-4 py-3">
        <AppLink href="/" data-bam-client-nav="1" className="shrink-0">
          <Image
            src="/brand/logo-mark.webp"
            alt="BAM Mobile Detailing"
            width={56}
            height={48}
            priority
          />
        </AppLink>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="min-h-11 px-3 text-sm font-semibold"
            onClick={() => {
              if (paying) {
                setPaying(false);
                return;
              }
              props.onBack();
            }}
          >
            Back
          </button>
          {props.stepIndex > 0 ? (
            <button
              type="button"
              className="min-h-11 px-2 text-sm font-semibold text-ink/70 underline"
              onClick={() => setConfirmReset(true)}
            >
              Start over
            </button>
          ) : null}
          <AppLink
            className="inline-flex min-h-11 items-center rounded-full border border-line bg-paper px-4 text-sm font-semibold shadow-sm"
            href="/gift-cards"
            data-bam-client-nav="1"
          >
            Gift cards
          </AppLink>
        </div>
      </header>
      <div className={`mx-auto w-full max-w-[960px] flex-1 px-4 ${showStickyBar ? 'pb-28' : ''}`}>
        <div className="flex items-center gap-3">
          <ol className="grid flex-1 grid-cols-7 gap-1" aria-label="Checkout steps">
            {Array.from({ length: props.stepCount }, (_, index) => (
              <li
                key={index}
                aria-current={index === props.stepIndex ? 'step' : undefined}
                className={`h-2 rounded-full transition-colors duration-300 ${index <= props.stepIndex ? 'bg-pine' : 'bg-white'}`}
              />
            ))}
          </ol>
          <p className="shrink-0 text-xs font-semibold">
            Step {props.stepIndex + 1} of {props.stepCount} · {props.stepLabel}
          </p>
        </div>
        <main
          id="content"
          className={`mt-6 ${stepMotion.current === 'back' ? 'step-back' : 'step-forward'}`}
          key={props.stepId}
        >
          {props.resumeNote ? <p className="mb-3 text-sm">{props.resumeNote}</p> : null}
          {props.error ? (
            <p role="alert" className="mb-3 text-sm text-clay">
              {props.error}
            </p>
          ) : null}
          {props.quoteSaved ? (
            <section className={card}>
              <h1 className="font-serif text-4xl leading-none">Request saved</h1>
              <p className="mt-3 text-sm leading-relaxed">
                Your request is saved. We will quote this van. There is no deposit.
              </p>
            </section>
          ) : (
            <>
              <h1
                id="step-heading"
                tabIndex={-1}
                className="font-serif text-4xl leading-none outline-none sm:text-6xl"
              >
                {paying ? 'Pay the deposit' : copy.title}
              </h1>
              <p className="mt-3 font-sans text-base">
                {paying
                  ? 'Stripe test mode. This is not a live charge.'
                  : copy.sub}
              </p>
              <div className="mt-6 grid gap-4">
                {props.stepId === 'vehicle' ? <VehicleStep {...props} vehicle={vehicle} /> : null}
                {props.stepId === 'contact' ? <ContactStep {...props} /> : null}
                {props.stepId === 'service' && vehicle ? (
                  <ServiceStep
                    vehicle={vehicle}
                    vehicles={props.vehicles}
                    setActive={props.setActive}
                    active={props.active}
                    halfOpen={halfOpen}
                    setHalfOpen={setHalfOpen}
                    selectService={props.selectService}
                    patch={props.patch}
                    addons={props.addons}
                  />
                ) : null}
                {props.stepId === 'addons' && vehicle ? (
                  <AddonsStep
                    vehicle={vehicle}
                    addons={props.addons}
                    toggleAddon={props.toggleAddon}
                    onSkip={props.onSkipAddons}
                  />
                ) : null}
                {props.stepId === 'address' ? <AddressStep {...props} /> : null}
                {props.stepId === 'time' ? (
                  <TimeStep
                    days={props.days}
                    loading={props.daysLoading}
                    picked={props.picked}
                    setPicked={props.setPicked}
                    pending={props.pending}
                  />
                ) : null}
                {props.stepId === 'review' ? (
                  <PayStep
                    props={{
                      ...props,
                      holdExpiresAt: props.holdExpiresAt,
                      onHoldExpired: props.onHoldExpired,
                      onPickAgain: props.onPickAgain,
                      city: props.city,
                      zip: props.addressZip,
                      picked: props.picked,
                      vehicles: props.vehicles,
                      bookingId: props.bookingId,
                      confirmationToken: props.confirmationToken,
                      travelFeeCents:
                        props.travel && !props.travel.pending && (props.travel.feeCents ?? 0) > 0
                          ? props.travel.feeCents
                          : null,
                    }}
                    promoOpen={promoOpen}
                    setPromoOpen={setPromoOpen}
                    promo={promo}
                    setPromo={setPromo}
                    promoMessage={promoMessage}
                    setPromoMessage={setPromoMessage}
                    paying={paying}
                    onBeginPay={() => setPaying(true)}
                  />
                ) : null}
              </div>
            </>
          )}
        </main>
      </div>
      {showStickyBar ? (
        <div
          data-booking-bar=""
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper px-4 pt-3 shadow-[0_-8px_24px_rgba(32,32,32,0.08)]"
          style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
        >
          <div className="mx-auto flex max-w-[960px] items-center justify-between gap-4">
            <div className="min-w-[5.5rem]">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">Subtotal</p>
              <p className="text-xl font-semibold leading-none" data-booking-subtotal="">
                {subtotalLabel}
              </p>
            </div>
            <button
              type="button"
              className="inline-flex min-h-12 min-w-[8.5rem] items-center justify-center rounded-full bg-[#FFF212] px-6 text-base font-semibold text-ink hover:bg-[#F2E600] active:bg-[#E0D400] disabled:bg-[#F6F1A8] disabled:text-ink/40"
              disabled={props.continueDisabled || props.pending}
              onClick={props.onContinue}
            >
              {props.pending ? 'Saving…' : continueLabel}
            </button>
          </div>
        </div>
      ) : null}
      {confirmReset ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-ink/40 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="start-over-title"
        >
          <div className="w-full max-w-sm rounded-3xl bg-paper p-5">
            <h2 id="start-over-title" className="font-serif text-3xl leading-none">
              Start over?
            </h2>
            <p className="mt-3 text-sm">Your entries will be cleared.</p>
            <div className="mt-4 grid gap-2">
              <button
                type="button"
                className="min-h-12 rounded-full border border-line text-sm font-semibold"
                onClick={() => {
                  setConfirmReset(false);
                  props.onStartOver();
                }}
              >
                Start over
              </button>
              <button
                type="button"
                className="min-h-12 text-sm font-semibold"
                onClick={() => setConfirmReset(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function VehicleStep(props: {
  vehicles: BookVehicle[];
  active: number;
  setActive: (index: number) => void;
  setSecond: (on: boolean) => void;
  sizes: Array<{ id: SizeClassId; name: string; description: string }>;
  quoteVan: boolean;
  makeQuery: string;
  setMakeQuery: (value: string) => void;
  makeFocused: boolean;
  setMakeFocused: (value: boolean) => void;
  otherMakeOpen: boolean;
  setOtherMakeOpen: (value: boolean) => void;
  modelQuery: string;
  setModelQuery: (value: string) => void;
  modelFocused: boolean;
  setModelFocused: (value: boolean) => void;
  models: string[];
  modelsLoading: boolean;
  modelsUnavailable: boolean;
  olderOpen: boolean;
  setOlderOpen: (value: boolean) => void;
  chooseMake: (make: string) => void;
  chooseModel: (model: string) => void;
  chooseYear: (year: number) => void;
  patch: (index: number, patch: Partial<BookVehicle>) => void;
  showErrors: boolean;
  vehicle: BookVehicle | undefined;
}) {
  const vehicle = props.vehicle;
  if (!vehicle) return null;
  const years = yearBubbles().slice(0, 11);
  const bubbles = modelBubbles(vehicle.make, props.models, sizeMappedModels);
  const sizeName = props.sizes.find((size) => size.id === vehicle.sizeId)?.name;
  return (
    <div className="grid gap-4">
      <label className="flex items-center justify-between gap-3 rounded-full bg-paper px-4 py-3 text-sm shadow-sm">
        <span>
          Add a second vehicle{' '}
          <span className="ml-2 rounded-full bg-pine px-2 py-1 text-xs font-semibold text-paper">
            Save 10%
          </span>
        </span>
        <input
          type="checkbox"
          checked={props.vehicles.length > 1}
          onChange={(event) => props.setSecond(event.target.checked)}
        />
      </label>
      {props.vehicles.length > 1 ? (
        <div className="flex gap-2" role="tablist" aria-label="Vehicles">
          {props.vehicles.map((item, index) => (
            <button
              key={item.key}
              type="button"
              className={`min-h-11 rounded-full px-4 text-sm font-semibold ${index === props.active ? choiceOnClass : choiceOffClass}`}
              onClick={() => props.setActive(index)}
            >
              Vehicle {index + 1}
            </button>
          ))}
        </div>
      ) : null}
      <section className={card}>
        <h2 className="text-sm font-semibold">Make</h2>
        <div
          role="radiogroup"
          aria-label="Popular makes"
          className="mt-3 grid grid-cols-3 gap-2"
          onKeyDown={moveFocus}
        >
          {makeTiles.map((make) => (
            <button
              key={make}
              type="button"
              role="radio"
              aria-checked={vehicle.make === make && !vehicle.makeIsOther}
              className={`min-h-14 rounded-2xl px-2 text-sm font-semibold ${vehicle.make === make && !vehicle.makeIsOther ? choiceOnClass : choiceOffClass}`}
              onPointerDown={(event) => event.preventDefault()}
              onClick={() => {
                props.setOtherMakeOpen(false);
                props.chooseMake(make);
              }}
            >
              {make}
            </button>
          ))}
          <button
            type="button"
            className={`min-h-14 rounded-2xl px-2 text-sm font-semibold ${choiceOffClass}`}
            onClick={() => props.setOtherMakeOpen(true)}
          >
            Other make
          </button>
        </div>
        <div className="mt-3 grid gap-2">
          <label className="grid gap-1 text-sm font-semibold">
            Search all makes
            <input
              id="make-search"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={props.makeFocused}
              className={field}
              value={props.makeFocused ? props.makeQuery : vehicle.make}
              onFocus={() => props.setMakeFocused(true)}
              onBlur={() => props.setMakeFocused(false)}
              onChange={(event) => props.setMakeQuery(event.target.value)}
            />
          </label>
          {props.makeFocused ? (
            <ul className="max-h-48 overflow-auto rounded-2xl bg-paper shadow-sm" role="listbox">
              {makesForQuery(props.makeQuery)
                .slice(0, 12)
                .map((make) => (
                  <li key={make}>
                    <button
                      type="button"
                      className="min-h-11 w-full px-4 text-left text-sm"
                      onPointerDown={(event) => event.preventDefault()}
                      onClick={() => props.chooseMake(make)}
                    >
                      {make}
                    </button>
                  </li>
                ))}
            </ul>
          ) : null}
          {props.otherMakeOpen || vehicle.makeIsOther ? (
            <label className="grid gap-1 text-sm font-semibold">
              Make
              <input
                aria-label="Make"
                className={field}
                value={vehicle.makeIsOther ? vehicle.make : ''}
                onChange={(event) =>
                  props.patch(props.active, {
                    make: event.target.value,
                    makeIsOther: true,
                    model: '',
                    sizeId: null,
                  })
                }
              />
            </label>
          ) : null}
        </div>
        {props.showErrors && !vehicle.make.trim() ? (
          <p className="mt-2 text-sm text-clay">Choose a make.</p>
        ) : null}
      </section>
      {vehicle.make ? (
        <section className={card}>
          <h2 className="text-sm font-semibold">Model</h2>
          <div
            role="radiogroup"
            aria-label="Popular models"
            className="mt-3 flex flex-wrap gap-2"
            onKeyDown={moveFocus}
          >
            {bubbles.map((model) => (
              <button
                key={model}
                type="button"
                role="radio"
                aria-checked={vehicle.model === model && !vehicle.modelIsOther}
                className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold ${vehicle.model === model && !vehicle.modelIsOther ? choiceOnClass : choiceOffClass}`}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => props.chooseModel(model)}
              >
                {model}
              </button>
            ))}
          </div>
          {props.modelsLoading ? (
            <div className="mt-3 flex flex-wrap gap-2" aria-busy="true" aria-label="Loading models">
              <Skeleton className="h-11 w-24 rounded-full" />
              <Skeleton className="h-11 w-28 rounded-full" />
              <Skeleton className="h-11 w-20 rounded-full" />
            </div>
          ) : null}
          {props.modelsUnavailable ? (
            <p className="mt-2 text-sm">The model list did not load. Type the model below.</p>
          ) : null}
          <label className="mt-3 grid gap-1 text-sm font-semibold">
            Search models
            <input
              id="model-search"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={props.modelFocused}
              className={field}
              value={props.modelFocused && props.modelQuery ? props.modelQuery : vehicle.model}
              onFocus={() => props.setModelFocused(true)}
              onBlur={() => props.setModelFocused(false)}
              onChange={(event) => props.setModelQuery(event.target.value)}
            />
          </label>
          {props.modelFocused ? (
            <ul
              className="mt-2 max-h-48 overflow-auto rounded-2xl bg-paper shadow-sm"
              role="listbox"
            >
              {props.models
                .filter((model) =>
                  model.toLowerCase().includes(props.modelQuery.trim().toLowerCase()),
                )
                .slice(0, 12)
                .map((model) => (
                  <li key={model}>
                    <button
                      type="button"
                      className="min-h-11 w-full px-4 text-left text-sm"
                      onPointerDown={(event) => event.preventDefault()}
                      onClick={() => props.chooseModel(model)}
                    >
                      {model}
                    </button>
                  </li>
                ))}
            </ul>
          ) : null}
          <button
            type="button"
            className="mt-3 min-h-11 text-sm font-semibold text-pine"
            onClick={() =>
              props.patch(props.active, {
                modelIsOther: true,
                model: '',
                sizeId: null,
                showSizes: true,
              })
            }
          >
            {OTHER_MODEL}
          </button>
          {vehicle.modelIsOther || vehicle.makeIsOther ? (
            <label className="mt-2 grid gap-1 text-sm font-semibold">
              Model
              <input
                aria-label="Model"
                className={field}
                value={vehicle.model}
                onChange={(event) =>
                  props.patch(props.active, {
                    model: event.target.value,
                    modelIsOther: true,
                    showSizes: true,
                  })
                }
              />
            </label>
          ) : null}
          {props.showErrors && !vehicle.model.trim() ? (
            <p className="mt-2 text-sm text-clay">Choose a model.</p>
          ) : null}
        </section>
      ) : null}
      {vehicle.model ? (
        <section className={card}>
          <h2 className="text-sm font-semibold">Year</h2>
          <div
            role="radiogroup"
            aria-label="Model year"
            className="mt-3 flex flex-wrap gap-2"
            onKeyDown={moveFocus}
          >
            {years.map((year) => (
              <button
                key={year}
                type="button"
                role="radio"
                aria-checked={vehicle.year === year}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold ${vehicle.year === year ? choiceOnClass : choiceOffClass}`}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => props.chooseYear(year)}
              >
                {year}
              </button>
            ))}
            <button
              type="button"
              className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold ${choiceOffClass}`}
              aria-expanded={props.olderOpen}
              onClick={() => props.setOlderOpen(true)}
            >
              Older
            </button>
          </div>
          {props.olderOpen || (vehicle.year != null && !years.includes(vehicle.year)) ? (
            <label className="mt-3 grid gap-1 text-sm font-semibold">
              Older year
              <select
                id="older-year"
                className={field}
                value={vehicle.year && !years.includes(vehicle.year) ? vehicle.year : ''}
                onChange={(event) => props.chooseYear(Number(event.target.value))}
              >
                <option value="">Choose a year</option>
                {olderYears().map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          {props.showErrors && vehicle.year == null ? (
            <p className="mt-2 text-sm text-clay">Choose a year.</p>
          ) : null}
          <label className="mt-4 grid gap-1 text-sm font-semibold">
            Trim <span className="font-normal text-ink/70">Optional</span>
            <input
              className={field}
              value={vehicle.trim}
              maxLength={40}
              autoComplete="off"
              onChange={(event) => props.patch(props.active, { trim: event.target.value })}
            />
          </label>
        </section>
      ) : null}
      {vehicle.model && vehicle.year && props.quoteVan ? (
        <p className={card} role="status">
          Vans are quoted, not booked online. There is no deposit. Continue and we will save your
          request.
        </p>
      ) : null}
      {vehicle.model && vehicle.year && !props.quoteVan && vehicle.sizeId && !vehicle.showSizes ? (
        <p className="text-sm">
          <span className="inline-flex min-h-11 items-center rounded-full bg-paper px-4 font-semibold shadow-sm">
            Priced as {sizeName}
          </span>{' '}
          <button
            type="button"
            className="font-semibold text-pine underline"
            onClick={() => props.patch(props.active, { showSizes: true })}
          >
            Change
          </button>
        </p>
      ) : null}
      {vehicle.model &&
      vehicle.year &&
      !props.quoteVan &&
      (vehicle.showSizes || !vehicle.sizeId) ? (
        <section className={card}>
          <h2 className="text-sm font-semibold">
            We couldn&apos;t size this one. Pick the closest size.
          </h2>
          <div role="radiogroup" aria-label="Vehicle size" className="mt-3 grid gap-2">
            {props.sizes.map((size) => (
              <button
                key={size.id}
                type="button"
                role="radio"
                aria-checked={vehicle.sizeId === size.id}
                className={`min-h-14 rounded-2xl px-4 text-left ${vehicle.sizeId === size.id ? choiceOnClass : choiceOffClass}`}
                onClick={() => props.patch(props.active, { sizeId: size.id, showSizes: false })}
              >
                <span className="block font-semibold">{size.name}</span>
                <span className="text-sm opacity-80">{size.description}</span>
              </button>
            ))}
          </div>
        </section>
      ) : null}
      <p className="sr-only">{OTHER_MAKE}</p>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <li className="inline-flex items-center gap-1.5">
          <TrustCheck />
          {googleReviewCountPhrase()}
        </li>
        <li className="inline-flex items-center gap-1.5">
          <TrustCheck />
          24hr guarantee
        </li>
        <li className="inline-flex items-center gap-1.5">
          <TrustCheck />
          We bring water, power & equipment
        </li>
      </ul>
    </div>
  );
}

function ContactStep(props: {
  contactName: string;
  setContactName: (value: string) => void;
  contactPhone: string;
  setContactPhone: (value: string) => void;
  contactEmail: string;
  setContactEmail: (value: string) => void;
  followUp: boolean;
  setFollowUp: (value: boolean) => void;
  marketing: boolean;
  setMarketing: (value: boolean) => void;
  showErrors: boolean;
}) {
  return (
    <div className={`${card} grid gap-4`}>
      <BlurField
        label="Full name"
        name="name"
        autoComplete="name"
        value={props.contactName}
        onChange={props.setContactName}
        error={normalizePersonName(props.contactName) ? null : 'Enter the full name.'}
        force={props.showErrors}
      />
      <BlurField
        label="Mobile"
        name="phone"
        type="tel"
        autoComplete="tel"
        value={props.contactPhone}
        onChange={props.setContactPhone}
        error={normalizePhone(props.contactPhone) ? null : 'Enter a 10-digit mobile number.'}
        force={props.showErrors}
      />
      <BlurField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        value={props.contactEmail}
        onChange={props.setContactEmail}
        error={normalizeEmail(props.contactEmail) ? null : 'Enter a valid email.'}
        force={props.showErrors}
      />
      <label className="flex min-h-11 items-start gap-3 text-sm">
        <input
          type="checkbox"
          className="mt-1"
          checked={props.followUp}
          onChange={(event) => props.setFollowUp(event.target.checked)}
        />
        <span>Email or text me if I leave this booking unfinished. I can opt out.</span>
      </label>
      <label className="flex min-h-11 items-start gap-3 text-sm">
        <input
          type="checkbox"
          className="mt-1"
          checked={props.marketing}
          onChange={(event) => props.setMarketing(event.target.checked)}
        />
        <span>Send me occasional news from BAM. This is not required.</span>
      </label>
    </div>
  );
}

function ServiceStep(props: {
  vehicle: BookVehicle;
  vehicles: BookVehicle[];
  active: number;
  setActive: (index: number) => void;
  halfOpen: boolean;
  setHalfOpen: (value: boolean) => void;
  selectService: (serviceId: string) => void;
  patch: (index: number, patch: Partial<BookVehicle>) => void;
  addons: Array<{ id: string; slug: string; name: string; priceLabel: string }>;
}) {
  const bookable = catalogServices.filter((item) => item.kind === 'package' && item.bookable);
  const full = servicesInStepOrder(bookable, serviceStepLayout.full);
  const selected =
    full.find((item) => item.id === props.vehicle.serviceId) ??
    full.find((item) => item.popular) ??
    full[0];
  const rest = full.filter((item) => item.id !== selected?.id);
  const pet = catalogServices.find((item) => item.slug === 'pet-hair');
  const interior = servicesInStepOrder(bookable, serviceStepLayout.interior);
  const exterior = servicesInStepOrder(bookable, serviceStepLayout.exterior);
  return (
    <div className="grid gap-3">
      {props.vehicles.length > 1 ? (
        <div className="flex gap-2">
          {props.vehicles.map((item, index) => (
            <button
              key={item.key}
              type="button"
              className={`min-h-11 rounded-full px-4 text-sm font-semibold ${index === props.active ? choiceOnClass : choiceOffClass}`}
              onClick={() => props.setActive(index)}
            >
              Vehicle {index + 1}
            </button>
          ))}
        </div>
      ) : null}
      <label className="flex min-h-11 items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={props.vehicle.petHair}
          onChange={(event) => {
            const on = event.target.checked;
            const addonIds =
              on && pet
                ? [...new Set([...props.vehicle.addonIds, pet.id])]
                : props.vehicle.addonIds.filter((id) => id !== pet?.id);
            props.patch(props.active, { petHair: on, petDeclined: false, addonIds });
          }}
        />
        Pet hair in the cabin
      </label>
      {selected ? (
        <Hero service={selected} vehicle={props.vehicle} onPick={props.selectService} />
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        {rest.map((service) => (
          <SmallService
            key={service.id}
            service={service}
            vehicle={props.vehicle}
            onPick={props.selectService}
          />
        ))}
      </div>
      <details
        className={card}
        open={props.halfOpen}
        onToggle={(event) => props.setHalfOpen(event.currentTarget.open)}
      >
        <summary className="cursor-pointer text-sm font-semibold">
          Only need half the detail?
        </summary>
        <Half
          heading="Interior only services"
          list={interior}
          vehicle={props.vehicle}
          onPick={props.selectService}
        />
        <Half
          heading="Exterior only services"
          list={exterior}
          vehicle={props.vehicle}
          onPick={props.selectService}
        />
      </details>
      <p className="text-sm leading-relaxed">{policies.headliner}</p>
    </div>
  );
}

function Hero({
  service,
  vehicle,
  onPick,
}: {
  service: (typeof catalogServices)[number];
  vehicle: BookVehicle;
  onPick: (id: string) => void;
}) {
  const price = vehicle.sizeId ? service.prices[vehicle.sizeId] : null;
  const selected = vehicle.serviceId === service.id;
  const duration = serviceDurationLabel(service.slug, vehicle.sizeId);
  return (
    <article className={selected ? 'rounded-3xl bg-pine p-4 text-paper' : card}>
      <button
        type="button"
        className="w-full text-left"
        onClick={() => onPick(service.id)}
        aria-pressed={selected}
      >
        <span className="flex items-start justify-between gap-3">
          <span className="font-serif text-3xl leading-none">{service.name}</span>
          {service.popular ? (
            <span
              className={`rounded-full px-2 py-1 text-xs font-semibold ${selected ? 'bg-[#FFF212] text-pine' : 'bg-pine text-paper'}`}
            >
              Most popular
            </span>
          ) : null}
        </span>
        <span className="mt-2 block text-lg font-semibold">{dollars(price)}</span>
        <span className="mt-1 block text-sm">{duration} · We come to you</span>
        <span className="mt-2 block text-sm opacity-80">{service.audience}</span>
      </button>
      <ul className="mt-4 grid gap-2 text-sm">
        {service.inclusions.map((line) => (
          <li key={line} className="flex gap-2">
            <span className="mt-0.5" aria-hidden="true">
              <TrustCheck className={selected ? 'text-[#FFF212]' : 'text-pine'} />
            </span>
            {line}
          </li>
        ))}
      </ul>
      <p className="mt-4 font-sans text-sm font-semibold">
        <a className={selected ? 'underline' : 'text-pine underline'} href={googleReviewLink}>
          {googleReviewCountPhrase()}
        </a>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <figure>
          <Image
            src="/images/ba-05-traverse-before.webp"
            alt="Cabin before a BAM detail"
            width={480}
            height={320}
            className="h-28 w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-1 text-xs">Before</figcaption>
        </figure>
        <figure>
          <Image
            src="/images/ba-05-traverse-after.webp"
            alt="Cabin after a BAM detail"
            width={480}
            height={320}
            className="h-28 w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-1 text-xs">After</figcaption>
        </figure>
      </div>
      <p className="mt-4 text-sm">
        Pet hair removal isn&apos;t included. Add it for{' '}
        {formatPrice(catalogAddons.find((item) => item.slug === 'pet-hair')?.prices.car ?? null).replace(
          /\.00$/,
          '',
        )}
        .
      </p>
    </article>
  );
}

function SmallService({
  service,
  vehicle,
  onPick,
}: {
  service: (typeof catalogServices)[number];
  vehicle: BookVehicle;
  onPick: (id: string) => void;
}) {
  const price = vehicle.sizeId ? service.prices[vehicle.sizeId] : null;
  const selected = vehicle.serviceId === service.id;
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`rounded-3xl p-4 text-left ${selected ? choiceOnClass : choiceOffClass}`}
      onClick={() => onPick(service.id)}
    >
      <span className="font-serif text-2xl leading-none">{service.name}</span>
      <span className="mt-1 block text-sm">{dollars(price)}</span>
      <span className="mt-1 block text-sm opacity-80">{service.audience}</span>
    </button>
  );
}

function Half({
  heading,
  list,
  vehicle,
  onPick,
}: {
  heading: string;
  list: typeof catalogServices;
  vehicle: BookVehicle;
  onPick: (id: string) => void;
}) {
  return (
    <section className="mt-4 grid gap-2">
      <h2 className="font-serif text-2xl leading-none">{heading}</h2>
      {list.map((service) => {
        const price = vehicle.sizeId ? service.prices[vehicle.sizeId] : null;
        const selected = vehicle.serviceId === service.id;
        return (
          <button
            key={service.id}
            type="button"
            aria-pressed={selected}
            className={`min-h-14 rounded-2xl px-4 py-3 text-left text-sm ${selected ? choiceOnClass : choiceOffClass}`}
            onClick={() => onPick(service.id)}
          >
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-serif text-xl leading-none">{service.name}</span>
              <span className="shrink-0 text-sm font-semibold">{dollars(price)}</span>
            </span>
            <span className="mt-1 block opacity-80">{service.audience}</span>
          </button>
        );
      })}
    </section>
  );
}

function AddonsStep(props: {
  vehicle: BookVehicle;
  addons: Array<{ id: string; slug: string; name: string; summary: string; priceLabel: string }>;
  toggleAddon: (id: string, slug: string) => void;
  onSkip: () => void;
}) {
  const slug =
    catalogServices.find((service) => service.id === props.vehicle.serviceId)?.slug ?? '';
  const visible = props.addons.filter(
    (addon) => !slug || addonOfferedWithService(addon.slug, slug, props.vehicle.sizeId),
  );
  return (
    <div className="grid gap-4">
      <button
        type="button"
        className={continueButtonClass}
        onClick={props.onSkip}
      >
        Skip, no add-ons
      </button>
      <Group
        title="Interior upgrades"
        list={addonsInGroup(visible, addonGroups.interior)}
        vehicle={props.vehicle}
        toggle={props.toggleAddon}
      />
      <Group
        title="Exterior upgrades"
        list={addonsInGroup(visible, addonGroups.exterior)}
        vehicle={props.vehicle}
        toggle={props.toggleAddon}
      />
      {showPetHairDecline({
        reported: props.vehicle.petHair,
        declined: props.vehicle.petDeclined,
      }) ? (
        <p className={card} role="note">
          {petHairDeclineNotice}
        </p>
      ) : null}
    </div>
  );
}

function Group({
  title,
  list,
  vehicle,
  toggle,
}: {
  title: string;
  list: Array<{ id: string; slug: string; name: string; summary: string; priceLabel: string }>;
  vehicle: BookVehicle;
  toggle: (id: string, slug: string) => void;
}) {
  if (list.length === 0) return null;
  return (
    <section className="grid gap-2">
      <h2 className="font-serif text-2xl leading-none">{title}</h2>
      {list.map((addon) => {
        const on = vehicle.addonIds.includes(addon.id);
        return (
          <button
            key={addon.id}
            type="button"
            aria-pressed={on}
            className={`flex min-h-16 items-start gap-3 rounded-3xl p-4 text-left ${on ? choiceOnClass : choiceOffClass}`}
            onClick={() => toggle(addon.id, addon.slug)}
          >
            <span
              className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${on ? 'border-paper text-paper' : 'border-line'}`}
              aria-hidden="true"
            >
              {on ? '✓' : ''}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex justify-between gap-3 font-semibold">
                <span>{addon.name}</span>
                <span>{addon.priceLabel.replace('.00', '')}</span>
              </span>
              <span className="mt-1 block text-sm opacity-80">{addon.summary}</span>
            </span>
          </button>
        );
      })}
    </section>
  );
}

function AddressStep(props: {
  address: string;
  setAddress: (value: string) => void;
  address2: string;
  setAddress2: (value: string) => void;
  city: string;
  setCity: (value: string) => void;
  region: string;
  setRegion: (value: string) => void;
  addressZip: string;
  onZip: (value: string) => void;
  away: boolean;
  setAway: (value: boolean) => void;
  travel: TravelAssessment | null;
  areaNote: string | null;
  showErrors: boolean;
}) {
  const fee = feeLine(props.travel);
  return (
    <div className={`${card} grid gap-4`}>
      <BlurField
        label="Street address"
        name="address-line1"
        autoComplete="address-line1"
        value={props.address}
        onChange={props.setAddress}
        error={props.address.trim() ? null : 'Enter the street address.'}
        force={props.showErrors}
      />
      <BlurField
        label="Apt or unit"
        name="address-line2"
        autoComplete="address-line2"
        value={props.address2}
        onChange={props.setAddress2}
        error={null}
        force={false}
        required={false}
      />
      <BlurField
        label="City"
        name="city"
        autoComplete="address-level2"
        value={props.city}
        onChange={props.setCity}
        error={props.city.trim() ? null : 'Enter the city.'}
        force={props.showErrors}
      />
      <div className="grid grid-cols-2 gap-3">
        <BlurField
          label="State"
          name="state"
          autoComplete="address-level1"
          value={props.region}
          onChange={props.setRegion}
          error={props.region.trim() ? null : 'Enter the state.'}
          force={props.showErrors}
        />
        <BlurField
          label="ZIP code"
          name="postal-code"
          autoComplete="postal-code"
          value={props.addressZip}
          onChange={props.onZip}
          error={/^\d{5}$/.test(props.addressZip) ? null : 'Enter a 5-digit ZIP.'}
          force={props.showErrors}
        />
      </div>
      {props.areaNote ? <p className="text-sm leading-relaxed">{props.areaNote}</p> : null}
      {fee ? (
        <p className="text-sm font-semibold" role="status">
          {fee}
        </p>
      ) : null}
      <aside className={goodToKnowClass}>
        <p className="text-xs font-semibold tracking-wide">GOOD TO KNOW</p>
        <p className="mt-2">No need to be home.</p>
      </aside>
      <label className="flex min-h-11 items-center justify-between gap-3 text-sm">
        <span>I won&apos;t be home during the detail</span>
        <input
          type="checkbox"
          checked={props.away}
          onChange={(event) => props.setAway(event.target.checked)}
        />
      </label>
    </div>
  );
}

function TimeStep(props: {
  days: DemoDay[];
  loading: boolean;
  picked: DemoWindow | null;
  setPicked: (window: DemoWindow) => void;
  pending: boolean;
}) {
  return (
    <div className="grid gap-4">
      <p className="text-sm">{demoAvailabilityLabel}</p>
      <DateViews
        days={props.days}
        loading={props.loading}
        picked={props.picked}
        setPicked={props.setPicked}
        pending={props.pending}
      />
      <aside className={goodToKnowClass}>
        <p className="text-xs font-semibold tracking-wide">GOOD TO KNOW</p>
        <p className="mt-2">Free weather reschedules.</p>
      </aside>
    </div>
  );
}

function TrustCheck({ className = 'text-pine' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`h-3.5 w-3.5 shrink-0 ${className}`}
      fill="none"
    >
      <path
        d="M3.5 8.2 6.4 11 12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PayStep({
  props,
  promoOpen,
  setPromoOpen,
  promo,
  setPromo,
  promoMessage,
  setPromoMessage,
  paying,
  onBeginPay,
}: {
  props: {
    lines: Array<{ name: string; amountCents: number | null; kind?: 'charge' | 'discount' }>;
    totalCents: number | null;
    depositCents: number | null;
    paymentMode: 'mock' | 'test' | 'refused';
    publishableKey: string | null;
    clientSecret: string | null;
    onMockPay: () => void;
    onPaid: (processing?: boolean) => void;
    onRemember: () => void;
    holdExpiresAt: string | null;
    onHoldExpired: () => void;
    onPickAgain: () => void;
    city: string;
    zip: string;
    picked: { start: string; label: string } | null;
    vehicles: BookVehicle[];
    travelFeeCents: number | null;
    bookingId: string | null;
    confirmationToken: string | null;
    onGiftApplied: (covered: boolean) => void;
  };
  promoOpen: boolean;
  setPromoOpen: (value: boolean) => void;
  promo: string;
  setPromo: (value: string) => void;
  promoMessage: string | null;
  setPromoMessage: (value: string | null) => void;
  paying: boolean;
  onBeginPay: () => void;
}) {
  const [expired, setExpired] = useState(false);
  const [giftDue, setGiftDue] = useState<number | null>(null);
  const [giftNote, setGiftNote] = useState<string | null>(null);
  const dueNow = giftDue ?? props.depositCents;
  const holdOpen = !expired && Boolean(props.holdExpiresAt);
  const discount = props.lines.find((line) => line.kind === 'discount');
  const where = [props.city, props.zip].filter(Boolean).join(', ');
  return (
    <div className="grid gap-4 pb-8">
      {props.holdExpiresAt && !expired ? (
        <HoldCountdown
          expiresAt={props.holdExpiresAt}
          onExpire={() => {
            setExpired(true);
            props.onHoldExpired();
          }}
        />
      ) : null}
      {paying && giftDue !== 0 ? (
        <DepositPay
          mode={props.paymentMode}
          publishableKey={props.publishableKey}
          clientSecret={props.clientSecret}
          bookingId={props.bookingId}
          holdOpen={holdOpen}
          onRemember={props.onRemember}
          onPaid={(processing) => props.onPaid(processing)}
          onMockPay={props.onMockPay}
        />
      ) : null}
      {paying ? null : (
      <section className="rounded-3xl bg-pine p-5 text-paper">
        {props.vehicles.map((item) => {
          const service = catalogServices.find((entry) => entry.id === item.serviceId);
          const price = service && item.sizeId ? service.prices[item.sizeId] : null;
          const vehicle = [item.year, item.make, item.model].filter(Boolean).join(' ');
          return (
            <p key={item.key} className="mt-2 flex justify-between gap-3 text-sm first:mt-0">
              <span>
                <span className="block font-semibold">{service?.name ?? 'Service'}</span>
                <span className="block text-paper/80">{vehicle}</span>
              </span>
              <span className="shrink-0 font-semibold">{dollars(price)}</span>
            </p>
          );
        })}
        {props.vehicles.flatMap((item) =>
          item.addonIds.map((id) => {
            const addon = catalogServices.find((entry) => entry.id === id);
            const price = addon && item.sizeId ? addon.prices[item.sizeId] : null;
            return (
              <p key={`${item.key}-${id}`} className="mt-2 flex justify-between gap-3 text-sm">
                <span>{addon?.name ?? 'Add-on'}</span>
                <span>{dollars(price)}</span>
              </p>
            );
          }),
        )}
        {discount && (discount.amountCents ?? 0) > 0 ? (
          <p className="mt-2 flex justify-between gap-3 text-sm">
            <span>Save 10%</span>
            <span>−{dollars(discount.amountCents)}</span>
          </p>
        ) : null}
        {props.travelFeeCents != null ? (
          <p className="mt-2 flex justify-between gap-3 text-sm">
            <span>Travel fee</span>
            <span>{dollars(props.travelFeeCents)}</span>
          </p>
        ) : null}
        {props.picked ? (
          <p className="mt-3 flex justify-between gap-3 text-sm">
            <span>When</span>
            <span className="text-right">{appointmentWhen(props.picked.start, 'America/New_York')}</span>
          </p>
        ) : null}
        {where ? (
          <p className="mt-2 flex justify-between gap-3 text-sm">
            <span>Where</span>
            <span>{where}</span>
          </p>
        ) : null}
        <p className="mt-4 flex items-baseline justify-between gap-3">
          <span className="text-sm">Total</span>
          <span className="text-3xl font-semibold text-[#FFF212]">{dollars(props.totalCents)}</span>
        </p>
        <p className="mt-3 flex justify-between gap-3 border-t border-white/30 pt-3 text-sm font-semibold">
          <span>Due today (deposit)</span>
          <span>{dollars(dueNow)}</span>
        </p>
      </section>
      )}
      {paying ? null : (
        <p className="font-sans text-sm leading-relaxed">{arrivalVarianceNote}</p>
      )}
      {expired ? (
        <div
          className="rounded-3xl bg-paper p-5 shadow-[0_10px_30px_rgba(32,32,32,0.06)]"
          role="status"
        >
          <p>This time is no longer held. Your other details are still here.</p>
          <button
            type="button"
            className="mt-4 min-h-12 w-full rounded-full bg-ink text-sm font-semibold text-paper"
            onClick={props.onPickAgain}
          >
            Pick a time again
          </button>
        </div>
      ) : (
        <>
          {giftDue === 0 ? (
            <button
              type="button"
              className={continueButtonClass}
              onClick={() => {
                void fetch('/api/gift-cards/confirm', {
                  method: 'POST',
                  headers: { 'content-type': 'application/json' },
                  body: JSON.stringify({
                    bookingId: props.bookingId,
                    confirmationToken: props.confirmationToken,
                  }),
                }).then((response) => {
                  if (response.ok) props.onPaid();
                  else setGiftNote('The booking was not confirmed. Try again.');
                });
              }}
            >
              Confirm booking →
            </button>
          ) : null}
          {giftDue !== 0 && !paying ? (
            <button type="button" className={continueButtonClass} onClick={onBeginPay}>
              Continue →
            </button>
          ) : null}
          {giftNote ? <p className="text-sm">{giftNote}</p> : null}
          {paying ? null : (
            <>
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <li className="inline-flex items-center gap-1.5">
                  <TrustCheck />
                  {googleReviewCountPhrase()}
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <TrustCheck />
                  24hr guarantee
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <TrustCheck />
                  We bring water, power & equipment
                </li>
              </ul>
              <p className="text-sm leading-relaxed">
                {policies.deposit} {policies.cancellation}
              </p>
              {giftDue === 0 ? null : (
                <p className="text-sm">
                  This preview charges $1.00 in test mode. That $1.00 is not the 25% deposit.
                </p>
              )}
            </>
          )}
        </>
      )}
      {paying ? null : (
      <>
      <aside className="border-l-4 border-pine bg-paper px-4 py-3 text-sm">
        <p className="text-xs font-semibold tracking-wide">GOOD TO KNOW</p>
        <ul className="mt-2 grid gap-1">
          <li>No need to be home.</li>
          <li>If something is off, tell us within 24 hours and we will make it right.</li>
          <li>{policies.payment}</li>
        </ul>
      </aside>
      <button
        type="button"
        className="text-left text-sm font-semibold text-pine underline"
        onClick={() => setPromoOpen(!promoOpen)}
      >
        Have a code?
      </button>
      {promoOpen ? (
        <form
          className="grid gap-2"
          onSubmit={async (event) => {
            event.preventDefault();
            const response = await fetch('/api/promo', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ code: promo }),
            });
            const payload = (await response.json()) as { message?: string };
            setPromoMessage(payload.message ?? 'That code is not active.');
          }}
        >
          <input
            className={field}
            aria-label="Code"
            value={promo}
            onChange={(event) => setPromo(event.target.value)}
            data-clarity-mask="true"
          />
          <button
            className="min-h-11 rounded-full bg-ink px-4 text-sm font-semibold text-paper"
            type="submit"
          >
            Apply
          </button>
          {promoMessage ? <p className="text-sm text-clay">{promoMessage}</p> : null}
        </form>
      ) : null}
      <GiftRedeem
        bookingId={props.bookingId}
        confirmationToken={props.confirmationToken}
        onResult={(result) => {
          setGiftDue(result.dueNowCents);
          props.onGiftApplied?.(result.dueNowCents === 0);
        }}
      />
      </>
      )}
    </div>
  );
}

function GiftRedeem({
  bookingId,
  confirmationToken,
  onResult,
}: {
  bookingId: string | null;
  confirmationToken: string | null;
  onResult: (result: { dueNowCents: number; message: string }) => void;
}) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [mask, setMask] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);

  return (
    <div>
      <button
        type="button"
        className="text-left text-sm font-semibold text-pine underline"
        onClick={() => setOpen((value) => !value)}
      >
        Have a gift card?
      </button>
      {open ? (
        <form
          className="mt-2 grid gap-2"
          onSubmit={async (event) => {
            event.preventDefault();
            const response = await fetch('/api/gift-cards/redeem', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ code, bookingId, confirmationToken }),
            });
            const payload = (await response.json()) as {
              message?: string;
              codeMask?: string;
              dueNowCents?: number;
              cardRemainingCents?: number;
              kind?: string;
            };
            if (!response.ok) {
              setNote(payload.message ?? 'That code could not be applied.');
              return;
            }
            setMask(payload.codeMask ?? null);
            setCode('');
            const remaining =
              payload.kind === 'bam' && payload.cardRemainingCents != null
                ? ` Remaining card balance ${dollars(payload.cardRemainingCents)}.`
                : '';
            const message = `${payload.message ?? ''}${remaining}`;
            setNote(message);
            if (payload.dueNowCents != null)
              onResult({ dueNowCents: payload.dueNowCents, message });
          }}
        >
          <input
            className={field}
            aria-label="Gift card code"
            value={mask ?? code}
            readOnly={Boolean(mask)}
            onChange={(event) => setCode(event.target.value)}
            data-clarity-mask="true"
          />
          {mask ? null : (
            <button
              className="min-h-11 rounded-full bg-ink px-4 text-sm font-semibold text-paper"
              type="submit"
            >
              Apply gift card
            </button>
          )}
          {note ? <p className="text-sm">{note}</p> : null}
        </form>
      ) : null}
    </div>
  );
}

function HoldCountdown({ expiresAt, onExpire }: { expiresAt: string; onExpire: () => void }) {
  const [now, setNow] = useState(() => Date.now());
  const fired = useRef(false);
  const minuteMark = useRef<number | null>(null);
  const [announcement, setAnnouncement] = useState('');
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, []);
  const seconds = Math.max(0, Math.ceil((new Date(expiresAt).getTime() - now) / 1000));
  useEffect(() => {
    if (seconds === 0 && !fired.current) {
      fired.current = true;
      onExpire();
    }
  }, [onExpire, seconds]);
  const minutesLeft = Math.ceil(seconds / 60);
  useEffect(() => {
    if (minuteMark.current === minutesLeft) return;
    minuteMark.current = minutesLeft;
    if (seconds === 0) {
      setAnnouncement('This time is no longer held.');
      return;
    }
    const unit = minutesLeft === 1 ? 'minute' : 'minutes';
    setAnnouncement(`We're holding your slot. ${minutesLeft} ${unit} left.`);
  }, [minutesLeft, seconds]);
  const text = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  const lastMinute = seconds > 0 && seconds <= 60;
  return (
    <div className="flex w-full items-center justify-between gap-3 py-1">
      <span className="flex min-w-0 items-center gap-2 text-base font-semibold text-ink" aria-hidden="true">
        <ClockIcon />
        We&apos;re holding your slot
      </span>
      <span
        className={`shrink-0 text-3xl font-bold tabular-nums ${lastMinute ? 'text-[#8E1520]' : 'text-clay'}`}
        aria-hidden="true"
      >
        {text}
      </span>
      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-clay" fill="none">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 8v4.5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function BlurField({
  label,
  name,
  value,
  onChange,
  error,
  force,
  autoComplete,
  type = 'text',
  required = true,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error: string | null;
  force: boolean;
  autoComplete: string;
  type?: string;
  required?: boolean;
}) {
  const [blurred, setBlurred] = useState(false);
  const show = (blurred || force) && error;
  return (
    <label className="grid gap-1 text-sm font-semibold">
      {label}
      <input
        className={field}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        data-clarity-mask="true"
        aria-invalid={show ? true : undefined}
        value={value}
        onBlur={() => setBlurred(true)}
        onChange={(event) => onChange(event.target.value)}
      />
      {show ? <span className="font-normal text-clay">{error}</span> : null}
    </label>
  );
}
