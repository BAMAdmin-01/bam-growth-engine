'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  multiVehicleDiscount,
  policies,
  services as catalogServices,
  travelConfig,
  zipFeeSentence,
} from '@bam/db/catalog';
import { assessTravel, type TravelAssessment } from '@bam/booking-core/travel';
import {
  addonOfferedWithService,
  lookupModelSize,
  modelRequiresQuote,
  normalizeEmail,
  normalizePersonName,
  normalizePhone,
} from '@bam/booking-core';
import { popularModels } from '@/lib/vehicle-catalog';
import { appointmentWhen } from '@/lib/arrival-week';
import { quoteVisit, type SizeClassId } from '@bam/booking-core/quote';
import {
  recommendForConditions,
  replacesPopularDefault,
  type ConditionChoiceId,
} from '@bam/booking-core/recommend';
import { checkoutSteps } from '@/lib/checkout-steps';
import { type DemoDay, type DemoWindow } from '@/lib/demo-availability';
import { dispatchMarketingEvent } from '@/lib/dispatch-marketing-event';
import {
  clearBookingStart,
  recordBookingComplete,
  recordBookingStart,
} from '@/lib/cta-analytics';
import { chooseListedMake, chooseYear, reconcileLoadedModels } from '@/lib/vehicle-selection';
import type { MarketingEventName } from '@/lib/marketing-events';
import { BookScreen } from './BookScreen';

const steps = checkoutSteps();
interface Choice {
  id: string;
  slug: string;
  name: string;
  summary: string;
  priceLabel: string;
}

interface VehicleDraft {
  key: string;
  year: number | null;
  make: string;
  makeIsOther: boolean;
  model: string;
  modelIsOther: boolean;
  trim: string;
  sizeId: SizeClassId | null;
  sizeTouched: boolean;
  soil: Exclude<ConditionChoiceId, 'petHair'> | null;
  petHair: boolean;
  petDeclined: boolean;
  serviceId: string | null;
  serviceChosen?: boolean;
  addonIds: string[];
  showSizes: boolean;
  restored?: boolean;
}

function defaultServiceId(item: VehicleDraft): string | null {
  const recommendation = recommendForConditions(
    {
      routine: item.soil === 'routine',
      heavySoil: item.soil === 'heavySoil',
      paint: item.soil === 'paint',
      petHair: item.petHair,
    },
    catalogServices,
  );
  const deluxe = catalogServices.find((service) => service.slug === 'deluxe' && service.bookable);
  if (replacesPopularDefault(recommendation)) {
    const interior = catalogServices.find((service) => service.slug === recommendation.primarySlug);
    return interior?.id ?? deluxe?.id ?? null;
  }
  return deluxe?.id ?? null;
}

function blankVehicle(): VehicleDraft {
  return {
    key: crypto.randomUUID(),
    year: null,
    make: '',
    makeIsOther: false,
    model: '',
    modelIsOther: false,
    trim: '',
    sizeId: null,
    sizeTouched: false,
    soil: null,
    petHair: false,
    petDeclined: false,
    serviceId: null,
    addonIds: [],
    showSizes: false,
  };
}

export function Checkout({
  addons,
  sizes,
  stripeMode,
  publishableKey,
  analyticsEnabled,
  resumeToken: initialResume,
  initialServiceId = null,
  initialSizeId = null,
  initialYear = null,
  initialMake = null,
  initialModel = null,
  initialZip = null,
}: {
  addons: Array<Choice & { priceLabel: string }>;
  sizes: Array<{ id: SizeClassId; name: string; description: string }>;
  stripeMode: 'mock' | 'test' | 'refused';
  publishableKey: string | null;
  analyticsEnabled: boolean;
  resumeToken: string | null;
  initialServiceId?: string | null;
  initialSizeId?: SizeClassId | null;
  initialYear?: number | null;
  initialMake?: string | null;
  initialModel?: string | null;
  initialZip?: string | null;
}) {
  const [step, setStep] = useState(0);
  const [zip, setZip] = useState(initialZip ?? '');
  const [zipOk, setZipOk] = useState(false);
  const [zipMessage, setZipMessage] = useState<string | null>(null);
  const [vehicles, setVehicles] = useState<VehicleDraft[]>([
    {
      ...blankVehicle(),
      year: initialYear,
      make: initialMake ?? '',
      model: initialModel ?? '',
      serviceId: initialServiceId,
      sizeId: initialSizeId,
      serviceChosen: Boolean(initialServiceId),
    },
  ]);
  const [active, setActive] = useState(0);
  const [makeQuery, setMakeQuery] = useState('');
  const [makeFocused, setMakeFocused] = useState(false);
  const [olderYearsOpen, setOlderYearsOpen] = useState(false);
  const [otherMakeOpen, setOtherMakeOpen] = useState(false);
  const [picked, setPicked] = useState<DemoWindow | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [modelQuery, setModelQuery] = useState('');
  const [modelFocused, setModelFocused] = useState(false);
  const [models, setModels] = useState<string[]>([]);
  const [modelsUnavailable, setModelsUnavailable] = useState(false);
  const [modelsLoading, setModelsLoading] = useState(false);
  const [savedContact, setSavedContact] = useState<{
    name: string;
    phone: string;
    email: string;
  } | null>(null);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [followUp, setFollowUp] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [address, setAddress] = useState('');
  const [address2, setAddress2] = useState('');
  const [region, setRegion] = useState('KY');
  const [addressZip, setAddressZip] = useState('');
  const [city, setCity] = useState('');
  const [access] = useState('');
  const [present, setPresent] = useState<'yes' | 'no' | null>(null);
  const [travel, setTravel] = useState<TravelAssessment | null>(null);
  const [days, setDays] = useState<DemoDay[]>([]);
  const [daysLoading, setDaysLoading] = useState(false);
  const giftCovered = useRef(false);
  const [booking, setBooking] = useState<{ id: string; token: string } | null>(null);
  const [holdId, setHoldId] = useState<string | null>(null);
  const [holdExpiresAt, setHoldExpiresAt] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentMode, setPaymentMode] = useState(stripeMode);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [resumeNote, setResumeNote] = useState<string | null>(null);
  const [quoteSaved, setQuoteSaved] = useState(false);
  const [draftToken, setDraftToken] = useState<string | null>(initialResume);
  const [, setResumePath] = useState<string | null>(null);
  const [sessionId] = useState(() => crypto.randomUUID());
  const [idempotencyKey, setIdempotencyKey] = useState(() => crypto.randomUUID());
  const paidRef = useRef(false);
  const [hydrated, setHydrated] = useState(false);
  const lastZipLookup = useRef('');

  const vehicle = vehicles[active] ?? vehicles[0];
  const bookable = catalogServices.filter((item) => item.kind === 'package' && item.bookable);

  function track(name: MarketingEventName, properties: Record<string, string | number | boolean>) {
    if (!analyticsEnabled) return;
    dispatchMarketingEvent(name, properties, {
      gtm: document.querySelector('[data-bam-gtm]') !== null,
    });
  }

  useEffect(() => {
    track('booking_started', { step: 'vehicle' });
    recordBookingStart();
    if (!initialResume) {
      try {
        const raw = sessionStorage.getItem('bam-checkout-progress');
        if (raw) {
          const saved = JSON.parse(raw) as {
            step?: number;
            zip?: string;
            zipOk?: boolean;
            vehicles?: VehicleDraft[];
            savedContact?: { name: string; phone: string; email: string } | null;
            contactName?: string;
            contactPhone?: string;
            contactEmail?: string;
            followUp?: boolean;
            marketing?: boolean;
            address?: string;
            address2?: string;
            region?: string;
            addressZip?: string;
            city?: string;
            present?: 'yes' | 'no' | null;
            picked?: DemoWindow | null;
            active?: number;
          };
          if (typeof saved.step === 'number') setStep(saved.step);
          if (typeof saved.zip === 'string') setZip(saved.zip);
          if (saved.zipOk) setZipOk(true);
          if (saved.vehicles?.length) {
            setVehicles(
              saved.vehicles.map((item) => ({
                ...blankVehicle(),
                ...item,
                trim: item.trim ?? '',
                makeIsOther: item.makeIsOther === true,
                modelIsOther: item.modelIsOther === true,
                sizeTouched: item.sizeTouched === true,
              })),
            );
          }
          if (typeof saved.active === 'number') setActive(saved.active);
          if (saved.savedContact) {
            setSavedContact(saved.savedContact);
            setContactName(saved.savedContact.name);
            setContactPhone(saved.savedContact.phone);
            setContactEmail(saved.savedContact.email);
          }
          if (typeof saved.contactName === 'string') setContactName(saved.contactName);
          if (typeof saved.contactPhone === 'string') setContactPhone(saved.contactPhone);
          if (typeof saved.contactEmail === 'string') setContactEmail(saved.contactEmail);
          if (saved.followUp) setFollowUp(true);
          if (saved.marketing) setMarketing(true);
          if (typeof saved.address === 'string') setAddress(saved.address);
          if (typeof saved.address2 === 'string') setAddress2(saved.address2);
          if (typeof saved.region === 'string') setRegion(saved.region);
          if (typeof saved.addressZip === 'string') setAddressZip(saved.addressZip);
          if (typeof saved.city === 'string') setCity(saved.city);
          if (saved.present === 'yes' || saved.present === 'no') setPresent(saved.present);
          if (saved.picked) setPicked(saved.picked);
        }
        if (initialZip) setZip(initialZip);
      } catch {
        sessionStorage.removeItem('bam-checkout-progress');
      }
    }
    setHydrated(true);
    document.getElementById('step-title')?.focus();
  }, []);

  useEffect(() => {
    if (!hydrated || initialResume) return;
    sessionStorage.setItem(
      'bam-checkout-progress',
      JSON.stringify({
        step,
        zip,
        zipOk,
        vehicles,
        savedContact,
        contactName,
        contactPhone,
        contactEmail,
        followUp,
        marketing,
        address,
        address2,
        region,
        addressZip,
        city,
        present,
        picked,
        active,
      }),
    );
  }, [
    hydrated,
    initialResume,
    step,
    zip,
    zipOk,
    vehicles,
    savedContact,
    contactName,
    contactPhone,
    contactEmail,
    followUp,
    marketing,
    address,
    address2,
    region,
    addressZip,
    city,
    present,
    picked,
    active,
  ]);

  useEffect(() => {
    document.getElementById('step-title')?.focus();
    if (steps[step]?.id === 'contact') track('contact_step_reached', { step: 'contact' });
    if (steps[step]?.id === 'service') track('service_pricing_viewed', { step: 'service' });
    if (steps[step]?.id === 'review') track('checkout_started', { step: 'review' });
  }, [step]);

  useEffect(() => {
    if (!initialResume) return;
    void (async () => {
      const response = await fetch(
        `/api/booking-drafts/resume?token=${encodeURIComponent(initialResume)}`,
      );
      const payload = (await response.json()) as {
        message?: string;
        draft?: Record<string, unknown>;
      };
      if (!response.ok) {
        setResumeNote(payload.message ?? 'That resume link is not valid.');
        return;
      }
      setResumeNote('We restored your saved booking.');
      setDraftToken(initialResume);
      const draft = payload.draft;
      if (!draft) return;
      if (typeof draft.zip === 'string') {
        setZip(draft.zip);
        setZipOk(true);
      }
      if (Array.isArray(draft.vehicles) && draft.vehicles.length > 0) {
        setVehicles(
          draft.vehicles.map((item) => {
            const row = item as Record<string, unknown>;
            return {
              ...blankVehicle(),
              year: typeof row.year === 'number' ? row.year : null,
              make: typeof row.make === 'string' ? row.make : '',
              model: typeof row.model === 'string' ? row.model : '',
              trim: typeof row.trim === 'string' ? row.trim : '',
              makeIsOther: row.makeIsOther === true,
              modelIsOther: row.modelIsOther === true,
              sizeId: (typeof row.sizeId === 'string' ? row.sizeId : null) as SizeClassId | null,
              soil: (typeof row.soil === 'string' ? row.soil : null) as VehicleDraft['soil'],
              petHair: row.petHair === true,
              petDeclined: row.petHairDeclined === true,
              serviceId: typeof row.serviceId === 'string' && row.serviceId ? row.serviceId : null,
              addonIds: Array.isArray(row.addonIds) ? row.addonIds.map(String) : [],
              restored: true,
            };
          }),
        );
      }
      if (draft.contact && typeof draft.contact === 'object') {
        const person = draft.contact as Record<string, unknown>;
        const restored = {
          name: `${person.firstName ?? ''} ${person.lastName ?? ''}`.trim(),
          phone: String(person.phone ?? ''),
          email: String(person.email ?? ''),
        };
        setSavedContact(restored);
        setContactName(restored.name);
        setContactPhone(restored.phone);
        setContactEmail(restored.email);
        setFollowUp(draft.followUpConsent === true);
        setStep(steps.findIndex((item) => item.id === 'service'));
      }
    })();
  }, [initialResume]);

  const quote = useMemo(() => {
    const ready = vehicles.flatMap((item) => {
      const selected = catalogServices.find((service) => service.id === item.serviceId);
      if (!selected || !item.sizeId) return [];
      return [
        {
          packageService: selected,
          sizeClassId: item.sizeId,
          addons: catalogServices.filter((service) => item.addonIds.includes(service.id)),
        },
      ];
    });
    if (ready.length !== vehicles.length || ready.length === 0) return null;
    return quoteVisit({
      vehicles: ready,
      travelFeeCents: travel?.feeCents ?? null,
      travelPending: travel ? travel.pending : true,
      depositBasisPoints: null,
      displayDepositBasisPoints: policies.depositPercent * 100,
      multiVehicleDiscountBasisPoints: multiVehicleDiscount.rateBasisPoints,
      placeholder: null,
    });
  }, [vehicles, travel]);

  function updateVehicle(patch: Partial<VehicleDraft>) {
    setVehicles((current) =>
      current.map((item, index) => (index === active ? { ...item, ...patch } : item)),
    );
  }

  function vehicleNeedsQuote(item: { make: string; model: string; year: number | null }) {
    return modelRequiresQuote(item.make, item.model, item.year);
  }

  function sizeFor(model: string, other: boolean) {
    if (other || modelRequiresQuote(vehicle.make, model, vehicle.year)) {
      return { sizeId: null as SizeClassId | null, showSizes: false, sizeTouched: false };
    }
    const mapped = lookupModelSize(vehicle.make, model, vehicle.year);
    return {
      sizeId: (mapped?.sizeId ?? null) as SizeClassId | null,
      showSizes: mapped == null,
      sizeTouched: false,
    };
  }

  function chooseModel(model: string) {
    updateVehicle({ model, modelIsOther: false, ...sizeFor(model, false) });
    setModelQuery('');
  }

  useEffect(() => {
    const make = vehicle?.make ?? '';
    const year = vehicle?.year ?? new Date().getFullYear();
    const other = vehicle?.makeIsOther === true;
    if (!make || other) {
      setModels([]);
      setModelsUnavailable(false);
      setModelsLoading(false);
      return;
    }
    const controller = new AbortController();
    setModelsLoading(true);
    setModelsUnavailable(false);
    void (async () => {
      try {
        const response = await fetch(
          `/api/vehicle-models?make=${encodeURIComponent(make)}&year=${year}`,
          { signal: controller.signal },
        );
        const payload = (await response.json()) as { models?: string[]; unavailable?: boolean };
        if (controller.signal.aborted) return;
        if (!response.ok || payload.unavailable) {
          setModels([]);
          setModelsUnavailable(true);
          return;
        }
        const names = payload.models ?? [];
        const extras = (popularModels[make] ?? []).filter(
          (model) => !names.includes(model) && lookupModelSize(make, model, year),
        );
        const listed = [...names, ...extras];
        setModels(listed);
        setModelsUnavailable(false);
        setVehicles((current) =>
          current.map((item, index) => {
            if (index !== active) return item;
            const itemYear = item.year ?? new Date().getFullYear();
            if (item.make !== make || itemYear !== year || item.makeIsOther) return item;
            const kept = reconcileLoadedModels(item, listed);
            if (kept !== item || !kept.model || kept.modelIsOther || kept.sizeTouched) return kept;
            if (modelRequiresQuote(kept.make, kept.model, kept.year)) {
              return { ...kept, sizeId: null, showSizes: false };
            }
            const mapped = lookupModelSize(kept.make, kept.model, kept.year);
            if (!mapped) return { ...kept, sizeId: null, showSizes: true };
            if (kept.sizeId === mapped.sizeId && !kept.showSizes) return kept;
            return { ...kept, sizeId: mapped.sizeId as SizeClassId, showSizes: false };
          }),
        );
      } catch (caught) {
        if (controller.signal.aborted) return;
        if (caught instanceof DOMException && caught.name === 'AbortError') return;
        setModels([]);
        setModelsUnavailable(true);
      } finally {
        if (!controller.signal.aborted) setModelsLoading(false);
      }
    })();
    return () => controller.abort();
  }, [active, vehicle?.year, vehicle?.make, vehicle?.makeIsOther]);

  async function lookupZip(value: string) {
    if (lastZipLookup.current === value) return;
    lastZipLookup.current = value;
    const assessment = assessTravel(value, travelConfig);
    if (!assessment) {
      lastZipLookup.current = '';
      setZipOk(false);
      setError('Enter a 5-digit ZIP code.');
      return;
    }
    setPending(true);
    setError(null);
    try {
      const response = await fetch('/api/availability', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ zip: assessment.zip }),
      });
      const payload = (await response.json()) as { message?: string; days?: DemoDay[] };
      if (!response.ok) throw new Error(payload.message ?? 'Could not check that ZIP.');
      if (lastZipLookup.current !== value) return;
      setZip(assessment.zip);
      setZipOk(true);
      setTravel(assessment);
      setZipMessage(zipFeeSentence(assessment.zip));
      setAddressZip((current) => (current === '' || current === zip ? assessment.zip : current));
      setDays(
        (payload.days ?? []).map((day) => ({
          ...day,
          windows: day.windows.map((window) => ({ ...window, demo: true as const })),
        })),
      );
    } catch (caught) {
      lastZipLookup.current = '';
      setZipOk(false);
      setError(caught instanceof Error ? caught.message : 'Could not check that ZIP.');
    } finally {
      setPending(false);
    }
  }

  useEffect(() => {
    if (!hydrated || !/^\d{5}$/.test(zip) || lastZipLookup.current === zip) return;
    void lookupZip(zip);
  }, [hydrated, zip]);

  async function saveContact(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const name = contactName.trim();
    const phone = contactPhone.trim();
    const email = contactEmail.trim();
    const follow = followUp;
    const ads = marketing;
    const [firstName, ...rest] = name.split(/\s+/);
    setPending(true);
    setError(null);
    try {
      const response = await fetch('/api/booking-drafts', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          zip,
          vehicles: vehicles.map((item) => ({
            sizeId: item.sizeId,
            serviceId: item.serviceId ?? '',
            addonIds: item.addonIds,
            soil: item.soil,
            petHair: item.petHair,
            petHairDeclined: item.petDeclined,
            year: item.year,
            make: item.make,
            model: item.model,
            trim: item.trim,
          })),
          travelFeeCents: null,
          travelPending: true,
          estimatedValueCents: null,
          discountCents: 0,
          lastCompletedStep: 'Contact',
          contactSubmitted: true,
          followUpConsent: follow,
          contact: {
            firstName,
            lastName: rest.join(' '),
            email,
            phone,
            addressLine1: '',
            city: '',
            smsConsent: false,
          },
        }),
      });
      const payload = (await response.json()) as {
        message?: string;
        resumeToken?: string;
        resumePath?: string;
      };
      if (!response.ok) throw new Error(payload.message ?? 'Could not save this booking.');
      setSavedContact({ name, phone, email });
      setFollowUp(follow);
      setMarketing(ads);
      if (payload.resumeToken) setDraftToken(payload.resumeToken);
      if (payload.resumePath) setResumePath(payload.resumePath);
      track('contact_submitted', { follow_up: follow, marketing: ads, vehicles: vehicles.length });
      if (vehicles.some((item) => vehicleNeedsQuote(item))) {
        setQuoteSaved(true);
        return;
      }
      setStep(2);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not save this booking.');
    } finally {
      setPending(false);
    }
  }

  async function pickWindow(window: { start: string; end: string; label: string }) {
    const lead = vehicles[0];
    if (
      !lead?.serviceId ||
      !lead.sizeId ||
      !savedContact ||
      vehicles.some((item) => vehicleNeedsQuote(item))
    ) {
      return;
    }
    setPending(true);
    setError(null);
    try {
      const holdResponse = await fetch('/api/holds', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          zip,
          serviceId: lead.serviceId,
          sizeClassId: lead.sizeId,
          addonIds: lead.addonIds,
          vehicles: vehicles.map((item) => ({
            serviceId: item.serviceId,
            sizeClassId: item.sizeId,
            addonIds: item.addonIds,
            year: item.year,
            make: item.make,
            model: item.model,
          })),
          start: window.start,
          end: window.end,
        }),
      });
      const holdPayload = (await holdResponse.json()) as { holdId?: string; message?: string };
      if (!holdResponse.ok) throw new Error(holdPayload.message ?? 'That window is gone.');
      const [firstName, ...rest] = savedContact.name.split(/\s+/);
      const bookResponse = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          idempotencyKey,
          holdId: holdPayload.holdId,
          sessionId,
          serviceId: lead.serviceId,
          sizeClassId: lead.sizeId,
          addonIds: lead.addonIds,
          vehicles: vehicles.map((item) => ({
            serviceId: item.serviceId,
            sizeClassId: item.sizeId,
            addonIds: item.addonIds,
            petHairReported: item.petHair,
            petHairDeclined: item.petDeclined,
            year: item.year,
            make: item.make,
            model: item.model,
            trim: item.trim.trim(),
          })),
          zip,
          travelFeeCents: travel?.feeCents ?? null,
          travelPending: travel?.pending ?? true,
          contact: {
            firstName,
            lastName: rest.join(' ') || firstName,
            email: savedContact.email,
            phone: savedContact.phone,
            addressLine1: [address, address2].filter((line) => line.trim()).join(', '),
            city,
            accessInstructions: `Present: ${present ?? 'unspecified'}. ${access}`.trim(),
            smsConsent: false,
            companyWebsite: '',
          },
        }),
      });
      const booked = (await bookResponse.json()) as {
        bookingId?: string;
        confirmationToken?: string;
        holdExpiresAt?: string;
        message?: string;
        clientSecret?: string;
      };
      if (!bookResponse.ok) throw new Error(booked.message ?? 'Could not hold that window.');
      setHoldId(holdPayload.holdId ?? null);
      setHoldExpiresAt(booked.holdExpiresAt ?? null);
      setBooking({ id: String(booked.bookingId), token: String(booked.confirmationToken) });
      const intent = await fetch('/api/payments/intent', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          bookingId: booked.bookingId,
          confirmationToken: booked.confirmationToken,
        }),
      });
      const intentPayload = (await intent.json()) as { clientSecret?: string; mode?: string };
      setClientSecret(intentPayload.clientSecret ?? null);
      if (
        intentPayload.mode === 'test' ||
        intentPayload.mode === 'mock' ||
        intentPayload.mode === 'refused'
      ) {
        setPaymentMode(intentPayload.mode);
      }
      track('appointment_selected', { demo: true });
      if (draftToken) {
        void fetch('/api/booking-drafts/complete', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ token: draftToken }),
        });
      }
      setStep(6);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'That window is gone.');
    } finally {
      setPending(false);
    }
  }

  async function releasePayHold() {
    const id = holdId;
    if (!id) return;
    setHoldId(null);
    setHoldExpiresAt(null);
    setBooking(null);
    setClientSecret(null);
    setIdempotencyKey(crypto.randomUUID());
    await fetch('/api/holds/release', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({ holdId: id, sessionId }),
    });
  }

  function maskPhone(phone: string): string {
    const last = phone.replace(/\D/g, '').slice(-4);
    return `(•••) •••-${last || '••••'}`;
  }

  function writeRequested(bookingId: string, bankProcessing = false) {
    const lines = vehicles.map((item) => ({
      service: catalogServices.find((service) => service.id === item.serviceId)?.name ?? 'Detail',
      vehicle: [item.year, item.make, item.model].filter(Boolean).join(' '),
      addons: item.addonIds.flatMap((id) => {
        const addon = addons.find((choice) => choice.id === id);
        return addon ? [addon.name] : [];
      }),
    }));
    const when = picked ? appointmentWhen(picked.start, 'America/New_York') : '';
    sessionStorage.setItem(
      'bam_requested',
      JSON.stringify({
        bookingId,
        lines,
        when,
        city,
        zip: addressZip || zip,
        totalCents: total,
        depositCents: deposit,
        giftCovered: giftCovered.current,
        phoneMask: maskPhone(contactPhone),
        windowStart: picked?.start ?? null,
        windowEnd: picked?.end ?? null,
        bankProcessing,
      }),
    );
  }

  function openRequested(bookingId: string, bankProcessing = false) {
    writeRequested(bookingId, bankProcessing);
    paidRef.current = true;
    window.location.replace(`/book/requested/${bookingId}`);
  }

  async function startOver() {
    await releasePayHold();
    giftCovered.current = false;
    setStep(0);
    setVehicles([
      {
        ...blankVehicle(),
        year: initialYear,
        make: initialMake ?? '',
        model: initialModel ?? '',
        serviceId: initialServiceId,
        sizeId: initialSizeId,
        serviceChosen: Boolean(initialServiceId),
      },
    ]);
    setActive(0);
    setMakeQuery('');
    setModelQuery('');
    setPicked(null);
    setShowErrors(false);
    setSavedContact(null);
    setContactName('');
    setContactPhone('');
    setContactEmail('');
    setFollowUp(false);
    setMarketing(false);
    setAddress('');
    setAddress2('');
    setCity('');
    setAddressZip('');
    setPresent(null);
    setTravel(null);
    setDays([]);
    setBooking(null);
    setClientSecret(null);
    setError(null);
    setQuoteSaved(false);
    setIdempotencyKey(crypto.randomUUID());
    setZip('');
    setZipOk(false);
    lastZipLookup.current = '';
    sessionStorage.removeItem('bam-checkout-progress');
    clearBookingStart();
  }

  function selectService(service: (typeof bookable)[number]) {
    const pet = addons.find((item) => item.slug === 'pet-hair');
    const addonIds = (
      vehicle.petHair && pet && !vehicle.petDeclined
        ? [...new Set([...vehicle.addonIds, pet.id])]
        : vehicle.addonIds
    ).filter((id) => {
      const slug = addons.find((item) => item.id === id)?.slug;
      return !slug || addonOfferedWithService(slug, service.slug, vehicle.sizeId);
    });
    updateVehicle({ serviceId: service.id, serviceChosen: true, addonIds });
    track('service_selected', { service: service.slug });
  }
  useEffect(() => {
    if (steps[step]?.id !== 'time' || !/^\d{5}$/.test(zip)) return;
    setDaysLoading(true);
    void (async () => {
      const response = await fetch('/api/availability', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          zip,
          vehicles: vehicles.map((item) => ({
            serviceId: item.serviceId,
            sizeClassId: item.sizeId,
            addonIds: item.addonIds,
          })),
        }),
      });
      const payload = (await response.json()) as {
        days?: DemoDay[];
        petHairDurationUnspecified?: boolean;
      };
      if (!response.ok) return;
      setDays(
        (payload.days ?? []).map((day) => ({
          ...day,
          windows: day.windows.map((window) => ({ ...window, demo: true as const })),
        })),
      );
      void payload.petHairDurationUnspecified;
    })().finally(() => setDaysLoading(false));
  }, [step, zip, vehicles]);

  useEffect(() => {
    function onLeave() {
      if (paidRef.current || steps[step]?.id !== 'review' || !holdId) return;
      void fetch('/api/holds/release', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({ holdId, sessionId }),
      });
    }
    window.addEventListener('pagehide', onLeave);
    return () => window.removeEventListener('pagehide', onLeave);
  }, [holdId, sessionId, step]);

  useEffect(() => {
    if (steps[step]?.id !== 'service') return;
    setVehicles((current) => {
      let changed = false;
      const next = current.map((item) => {
        if (item.serviceChosen || !item.sizeId) return item;
        const serviceId = defaultServiceId(item);
        if (!serviceId || serviceId === item.serviceId) return item;
        changed = true;
        const pet = catalogServices.find((service) => service.slug === 'pet-hair');
        const addonIds =
          item.petHair && pet && !item.petDeclined
            ? [...new Set([...item.addonIds, pet.id])]
            : item.addonIds;
        return { ...item, serviceId, addonIds };
      });
      return changed ? next : current;
    });
  }, [step, vehicles]);

  const deposit = quote?.calculatedDepositCents ?? null;
  const total = quote?.subtotalCents ?? null;
  const stepId = steps[step]?.id ?? 'vehicle';

  function patchVehicle(index: number, partial: Partial<VehicleDraft>) {
    setVehicles((current) =>
      current.map((item, itemIndex) => {
        if (itemIndex !== index) return item;
        const next = { ...item, ...partial };
        if (partial.sizeId && partial.sizeId !== item.sizeId) next.sizeTouched = true;
        return next;
      }),
    );
  }

  function setSecond(on: boolean) {
    setVehicles((current) =>
      on ? (current.length > 1 ? current : [...current, blankVehicle()]) : current.slice(0, 1),
    );
    if (!on) setActive(0);
  }

  function stepReady() {
    if (stepId === 'vehicle') {
      return vehicles.every(
        (item) =>
          item.year &&
          item.make.trim() &&
          item.model.trim() &&
          (item.sizeId || vehicleNeedsQuote(item)),
      );
    }
    if (stepId === 'contact') {
      return Boolean(
        normalizePersonName(contactName) &&
        normalizePhone(contactPhone) &&
        normalizeEmail(contactEmail),
      );
    }
    if (stepId === 'service') return vehicles.every((item) => item.serviceId);
    if (stepId === 'addons') return true;
    if (stepId === 'address') {
      return Boolean(
        address.trim() && city.trim() && region.trim() && /^\d{5}$/.test(addressZip || zip),
      );
    }
    if (stepId === 'time') return Boolean(picked);
    return false;
  }

  function onContinue() {
    if (pending) return;
    if (!stepReady()) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    if (stepId !== 'contact' && stepId !== 'time') setPending(true);
    if (stepId === 'vehicle') {
      track('vehicle_identified', { vehicles: vehicles.length });
      setStep(1);
      setPending(false);
      return;
    }
    if (stepId === 'contact') {
      void saveContact();
      return;
    }
    if (stepId === 'service') {
      setStep(3);
      setPending(false);
      return;
    }
    if (stepId === 'addons') {
      track('addons_selected', {
        count: vehicles.reduce((sum, item) => sum + item.addonIds.length, 0),
      });
      setStep(4);
      setPending(false);
      return;
    }
    if (stepId === 'address') {
      track('address_verified', { pending: travel?.pending === true });
      setStep(5);
      setPending(false);
      return;
    }
    if (stepId === 'time' && picked) void pickWindow(picked);
  }

  function skipAddons() {
    setVehicles((current) =>
      current.map((item) => ({
        ...item,
        addonIds: [],
        petDeclined: item.petHair ? true : item.petDeclined,
      })),
    );
      track('addons_selected', { count: 0 });
    setStep(4);
    setPending(false);
  }

  return (
    <BookScreen
      stepId={stepId}
      stepIndex={step}
      stepCount={steps.length}
      stepLabel={steps[step]?.label ?? 'Vehicle'}
      vehicles={vehicles}
      active={active}
      setActive={setActive}
      patch={patchVehicle}
      setSecond={setSecond}
      sizes={sizes}
      quoteVan={vehicles.some((item) => vehicleNeedsQuote(item))}
      makeQuery={makeQuery}
      setMakeQuery={setMakeQuery}
      makeFocused={makeFocused}
      setMakeFocused={setMakeFocused}
      otherMakeOpen={otherMakeOpen}
      setOtherMakeOpen={setOtherMakeOpen}
      modelQuery={modelQuery}
      setModelQuery={setModelQuery}
      modelFocused={modelFocused}
      setModelFocused={setModelFocused}
      models={models}
      modelsLoading={modelsLoading}
      modelsUnavailable={modelsUnavailable}
      olderOpen={olderYearsOpen}
      setOlderOpen={setOlderYearsOpen}
      chooseMake={(make) => {
        updateVehicle(chooseListedMake(vehicle, make));
        setMakeQuery('');
        setMakeFocused(false);
        setOtherMakeOpen(false);
      }}
      chooseModel={chooseModel}
      chooseYear={(year) => updateVehicle(chooseYear(vehicle, year))}
      contactName={contactName}
      setContactName={setContactName}
      contactPhone={contactPhone}
      setContactPhone={setContactPhone}
      contactEmail={contactEmail}
      setContactEmail={setContactEmail}
      followUp={followUp}
      setFollowUp={setFollowUp}
      marketing={marketing}
      setMarketing={setMarketing}
      address={address}
      setAddress={setAddress}
      address2={address2}
      setAddress2={setAddress2}
      city={city}
      setCity={setCity}
      region={region}
      setRegion={setRegion}
      addressZip={addressZip || zip}
      onZip={(value) => {
        const next = value.replace(/\D/g, '').slice(0, 5);
        setAddressZip(next);
        setZip(next);
      }}
      away={present === 'no'}
      setAway={(value) => setPresent(value ? 'no' : 'yes')}
      travel={travel}
      areaNote={zipMessage}
      days={days}
      picked={picked}
      setPicked={setPicked}
      addons={addons}
      selectService={(id) => {
        const service = bookable.find((item) => item.id === id);
        if (service) selectService(service);
      }}
      toggleAddon={(id, slug) => {
        const on = vehicle.addonIds.includes(id);
        updateVehicle({
          addonIds: on ? vehicle.addonIds.filter((item) => item !== id) : [...vehicle.addonIds, id],
          petDeclined: slug === 'pet-hair' && vehicle.petHair ? on : vehicle.petDeclined,
        });
      }}
      onSkipAddons={skipAddons}
      onContinue={onContinue}
      holdExpiresAt={holdExpiresAt}
      onHoldExpired={() => {
        const id = booking?.id;
        const token = booking?.token;
        void releasePayHold();
        if (!id || !token) return;
        void fetch('/api/payments/cancel', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          keepalive: true,
          body: JSON.stringify({ bookingId: id, confirmationToken: token }),
        });
      }}
      onPickAgain={() => setStep(steps.findIndex((item) => item.id === 'time'))}
      onStartOver={() => {
        void startOver();
      }}
      onGiftApplied={(covered) => {
        giftCovered.current = covered;
      }}
      daysLoading={daysLoading}
      bookingId={booking?.id ?? null}
      confirmationToken={booking?.token ?? null}
      onBack={() => {
        if (steps[step]?.id === 'review') {
          void releasePayHold().then(() => setStep(steps.findIndex((item) => item.id === 'time')));
          return;
        }
        if (step === 0) window.history.back();
        else setStep((value) => value - 1);
      }}
      continueDisabled={!stepReady()}
      pending={pending}
      error={error}
      showErrors={showErrors}
      quoteSaved={quoteSaved}
      resumeNote={resumeNote}
      totalCents={total}
      depositCents={deposit}
      lines={(quote?.lines ?? []).map((line) => ({
        name: line.name,
        amountCents: line.amountCents,
        kind: line.kind,
      }))}
      paymentMode={paymentMode}
      publishableKey={publishableKey}
      clientSecret={clientSecret}
      onMockPay={() => {
        if (!booking) return;
        void fetch('/api/payments/mock-confirm', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ bookingId: booking.id, confirmationToken: booking.token }),
        }).then((response) => {
          if (!response.ok || !booking) return;
          track('deposit_succeeded', { test: true });
          track('booking_confirmed', { test: true });
          recordBookingComplete();
          openRequested(booking.id);
        });
      }}
      onRemember={() => {
        if (booking) writeRequested(booking.id, false);
      }}
      onPaid={(processing) => {
        if (!booking) return;
        track('deposit_succeeded', { test: true });
        track('booking_confirmed', { test: true });
        recordBookingComplete();
        openRequested(booking.id, processing === true);
      }}
    />
  );
}
