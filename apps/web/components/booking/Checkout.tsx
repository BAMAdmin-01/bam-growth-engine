'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  multiVehicleDiscount,
  onlineBooking,
  policies,
  serviceAreaPlaceNames,
  services as catalogServices,
  travelConfig,
  zipAreaWelcome,
  zipFeeSentence,
} from '@bam/db/catalog';
import { assessTravel, type TravelAssessment } from '@bam/booking-core/travel';
import { lookupModelSize, modelRequiresQuote } from '@bam/booking-core';
import { formatCents, quoteVisit, type SizeClassId } from '@bam/booking-core/quote';
import {
  conditionChoices,
  conditionPrompt,
  petHairDeclineNotice,
  recommendForConditions,
  replacesPopularDefault,
  showPetHairDecline,
  type ConditionChoiceId,
} from '@bam/booking-core/recommend';
import { checkoutSteps } from '@/lib/checkout-steps';
import { demoAvailabilityLabel, type DemoDay } from '@/lib/demo-availability';
import { dispatchMarketingEvent } from '@/lib/dispatch-marketing-event';
import { vehicleYears } from '@/lib/vehicle-size';
import { OTHER_MAKE, OTHER_MODEL, makesForQuery, popularMakes } from '@/lib/vehicle-catalog';
import { chooseListedMake, chooseYear, reconcileLoadedModels } from '@/lib/vehicle-selection';
import type { MarketingEventName } from '@/lib/marketing-events';
import { StripePay } from './StripePay';

const steps = checkoutSteps();
const popularModels: Record<string, string[]> = {
  Toyota: ['Camry', 'RAV4', 'Tacoma', 'Sienna'],
  Honda: ['Accord', 'CR-V', 'Pilot', 'Odyssey'],
  Ford: ['F-150', 'Escape', 'Explorer'],
  Chevrolet: ['Silverado', 'Equinox', 'Tahoe'],
  Kia: ['Telluride', 'Sportage'],
  Nissan: ['Rogue', 'Frontier'],
  Hyundai: ['Tucson', 'Santa Fe'],
  Jeep: ['Wrangler', 'Grand Cherokee'],
};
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
}: {
  addons: Array<Choice & { priceLabel: string }>;
  sizes: Array<{ id: SizeClassId; name: string; description: string }>;
  stripeMode: 'mock' | 'test' | 'refused';
  publishableKey: string | null;
  analyticsEnabled: boolean;
  resumeToken: string | null;
  initialServiceId?: string | null;
  initialSizeId?: SizeClassId | null;
}) {
  const [step, setStep] = useState(0);
  const [zip, setZip] = useState('');
  const [zipOk, setZipOk] = useState(false);
  const [zipMessage, setZipMessage] = useState<string | null>(null);
  const [vehicles, setVehicles] = useState<VehicleDraft[]>([
    {
      ...blankVehicle(),
      serviceId: initialServiceId,
      sizeId: initialSizeId,
      serviceChosen: Boolean(initialServiceId),
    },
  ]);
  const [active, setActive] = useState(0);
  const [makeQuery, setMakeQuery] = useState('');
  const [makeFocused, setMakeFocused] = useState(false);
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
  const [addressZip, setAddressZip] = useState('');
  const [feeChangeNote, setFeeChangeNote] = useState<string | null>(null);
  const [city, setCity] = useState('');
  const [access, setAccess] = useState('');
  const [present, setPresent] = useState<'yes' | 'no' | null>(null);
  const [travel, setTravel] = useState<TravelAssessment | null>(null);
  const [days, setDays] = useState<DemoDay[]>([]);
  const [moreDates, setMoreDates] = useState(false);
  const [arrivalAcknowledged, setArrivalAcknowledged] = useState(false);
  const [petHairTimeUnspecified, setPetHairTimeUnspecified] = useState(false);
  const [hold, setHold] = useState<{
    id: string;
    label: string;
    start: string;
    end: string;
  } | null>(null);
  const [booking, setBooking] = useState<{ id: string; token: string } | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentMode, setPaymentMode] = useState(stripeMode);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [resumeNote, setResumeNote] = useState<string | null>(null);
  const [quoteSaved, setQuoteSaved] = useState(false);
  const [draftToken, setDraftToken] = useState<string | null>(initialResume);
  const [resumePath, setResumePath] = useState<string | null>(null);
  const [sessionId] = useState(() => crypto.randomUUID());
  const [idempotencyKey] = useState(() => crypto.randomUUID());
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
            followUp?: boolean;
            marketing?: boolean;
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
          if (saved.savedContact) {
            setSavedContact(saved.savedContact);
            setContactName(saved.savedContact.name);
            setContactPhone(saved.savedContact.phone);
            setContactEmail(saved.savedContact.email);
          }
          if (saved.followUp) setFollowUp(true);
          if (saved.marketing) setMarketing(true);
        }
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
      JSON.stringify({ step, zip, zipOk, vehicles, savedContact, followUp, marketing }),
    );
  }, [hydrated, initialResume, step, zip, zipOk, vehicles, savedContact, followUp, marketing]);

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

  function chooseCustomModel(model: string) {
    updateVehicle({ model, modelIsOther: true, ...sizeFor(model, true) });
  }

  useEffect(() => {
    const make = vehicle?.make ?? '';
    const year = vehicle?.year ?? null;
    const other = vehicle?.makeIsOther === true;
    if (!year || !make || other) {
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
        setModels(names);
        setModelsUnavailable(false);
        setVehicles((current) =>
          current.map((item, index) => {
            if (index !== active) return item;
            if (item.make !== make || item.year !== year || item.makeIsOther) return item;
            const kept = reconcileLoadedModels(item, names);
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

  async function saveContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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

  function applyAddressZip(nextZip: string) {
    const assessment = assessTravel(nextZip, travelConfig);
    if (!assessment) return;
    if (nextZip !== zip) {
      setFeeChangeNote(`Updated from ${zip}.`);
    } else {
      setFeeChangeNote(null);
    }
    setTravel(assessment);
    setZip(assessment.zip);
    setZipOk(true);
    setZipMessage(zipFeeSentence(assessment.zip));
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
            addressLine1: address,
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
        message?: string;
        clientSecret?: string;
      };
      if (!bookResponse.ok) throw new Error(booked.message ?? 'Could not hold that window.');
      setHold({
        id: String(holdPayload.holdId),
        label: window.label,
        start: window.start,
        end: window.end,
      });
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

  const recommendation = recommendForConditions(
    {
      routine: vehicle.soil === 'routine',
      heavySoil: vehicle.soil === 'heavySoil',
      paint: vehicle.soil === 'paint',
      petHair: vehicle.petHair,
    },
    catalogServices,
  );
  const orderedServices = [...bookable].sort((a, b) => {
    if (a.popular !== b.popular) return a.popular ? -1 : 1;
    if (a.group === 'full' && b.group !== 'full') return -1;
    if (b.group === 'full' && a.group !== 'full') return 1;
    return a.name.localeCompare(b.name);
  });
  const areaWelcome = /^\d{5}$/.test(zip) ? zipAreaWelcome(zip) : null;
  const placeNames = serviceAreaPlaceNames();
  const soonest = days
    .flatMap((day) =>
      day.windows
        .filter((window) => window.available)
        .map((window) => ({ ...window, when: `${day.date} · ${window.label}` })),
    )
    .slice(0, 4);
  useEffect(() => {
    if (steps[step]?.id !== 'time' || !/^\d{5}$/.test(zip)) return;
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
      setPetHairTimeUnspecified(payload.petHairDurationUnspecified === true);
    })();
  }, [step, zip, vehicles]);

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

  const showSummary = step >= 2 && quote !== null;
  const vehicleTabs = (
    <div role="group" aria-label="Vehicles" className="flex flex-wrap gap-2">
      {vehicles.map((item, index) => (
        <button
          key={item.key}
          type="button"
          aria-pressed={index === active}
          className={chip(index === active)}
          onClick={() => setActive(index)}
        >
          {index === active ? <span aria-hidden="true">✓ </span> : null}
          Vehicle {index + 1}
          {item.model ? ` · ${item.model}` : ''}
        </button>
      ))}
    </div>
  );
  const deposit = quote?.calculatedDepositCents ?? null;
  const total = quote?.subtotalCents ?? null;

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[minmax(0,40rem)_20rem] lg:px-6">
      <main id="content" className="pb-36 lg:pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">
          Step {step + 1} of {steps.length}
        </p>
        <ol className="mt-3 flex gap-1" aria-label="Checkout steps">
          {steps.map((item, index) => (
            <li
              key={item.id}
              aria-current={index === step ? 'step' : undefined}
              className={`h-1.5 flex-1 rounded-full ${index <= step ? 'bg-pine' : 'bg-line'}`}
            />
          ))}
        </ol>
        <h1
          id="step-title"
          tabIndex={-1}
          className="mt-6 font-serif text-4xl uppercase leading-none outline-none"
        >
          {steps[step]?.question}
        </h1>
        {resumeNote ? <p className="mt-3 text-sm">{resumeNote}</p> : null}
        {resumePath ? (
          <p className="mt-3 text-sm">
            Saved progress.{' '}
            <a className="font-semibold text-pine underline" href={resumePath}>
              Resume this booking
            </a>
            .{' '}
            <button
              type="button"
              className="font-semibold text-pine underline"
              onClick={async () => {
                if (!draftToken) return;
                await fetch('/api/booking-drafts/opt-out', {
                  method: 'POST',
                  headers: { 'content-type': 'application/json' },
                  body: JSON.stringify({ token: draftToken }),
                });
                setFollowUp(false);
                setResumeNote('Follow-up is off for this saved booking.');
              }}
            >
              Opt out of follow-up
            </button>
          </p>
        ) : null}
        {error ? (
          <p role="alert" className="mt-4 text-sm text-clay">
            {error}
          </p>
        ) : null}

        {quoteSaved ? (
          <div className="mt-6 grid gap-4">
            <p className="rounded-2xl border border-line p-4 text-sm leading-relaxed" role="status">
              Your request is saved. We will quote this van. There is no deposit.
            </p>
            <button
              type="button"
              className="text-sm font-semibold text-pine underline"
              onClick={() => setQuoteSaved(false)}
            >
              Back
            </button>
          </div>
        ) : null}

        {!quoteSaved && steps[step]?.id === 'vehicle' ? (
          <div className="mt-6 grid gap-6">
            <label className="grid gap-1 text-sm font-semibold">
              ZIP code
              <input
                className="min-h-12 rounded-2xl border border-line bg-paper px-4 font-normal"
                inputMode="numeric"
                autoComplete="postal-code"
                value={zip}
                onChange={(event) => {
                  const next = event.target.value.replace(/\D/g, '').slice(0, 5);
                  setZip(next);
                  if (next === lastZipLookup.current) setZipOk(true);
                  else {
                    setZipOk(false);
                    setZipMessage(null);
                  }
                }}
                required
              />
            </label>
            {pending ? (
              <p className="text-sm leading-relaxed" role="status">
                Checking this ZIP…
              </p>
            ) : null}
            {error && /^\d{5}$/.test(zip) ? (
              <button
                type="button"
                className="min-h-12 rounded-full border border-pine font-semibold text-pine"
                onClick={() => void lookupZip(zip)}
              >
                Check this ZIP again
              </button>
            ) : null}
            {areaWelcome && zipMessage ? (
              <div className="rounded-3xl border border-line bg-paper p-4">
                <p className="font-serif text-3xl uppercase leading-none">{areaWelcome.headline}</p>
                <p className="mt-3 text-sm leading-relaxed">{zipMessage}</p>
                <h2 className="mt-4 text-sm font-semibold">Where we serve</h2>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {placeNames.map((name) => (
                    <li key={name} className="rounded-full border border-line px-3 py-1 text-sm">
                      {name}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-ink/70">
                  Towns and cities from the checked ZIP list. Neighborhoods are not listed.
                </p>
              </div>
            ) : null}
            <p className="text-sm leading-relaxed">
              Online booking covers {onlineBooking.maxVehicles} vehicles. Each additional vehicle is{' '}
              {Math.round(multiVehicleDiscount.rate * 100)}% off. The highest-priced vehicle stays
              at full price.
            </p>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Vehicles">
              {vehicles.map((item, index) => (
                <button
                  key={item.key}
                  type="button"
                  className={chip(index === active)}
                  onClick={() => setActive(index)}
                >
                  Vehicle {index + 1}
                </button>
              ))}
              {vehicles.length < onlineBooking.maxVehicles ? (
                <button
                  type="button"
                  className={chip(false)}
                  onClick={() => {
                    setVehicles((current) => [...current, blankVehicle()]);
                    setActive(vehicles.length);
                  }}
                >
                  Add a vehicle
                </button>
              ) : null}
            </div>
            <div>
              <p className="text-sm font-semibold">Year</p>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Year">
                {vehicleYears()
                  .slice(0, 6)
                  .map((year) => (
                    <button
                      key={year}
                      type="button"
                      role="radio"
                      aria-checked={vehicle.year === year}
                      className={chip(vehicle.year === year)}
                      onClick={() => updateVehicle(chooseYear(vehicle, year))}
                    >
                      {vehicle.year === year ? <span aria-hidden="true">✓ </span> : null}
                      {year}
                    </button>
                  ))}
              </div>
              <label className="mt-3 grid gap-1 text-sm font-semibold">
                Earlier year
                <select
                  className="min-h-12 rounded-2xl border border-line bg-paper px-4 font-normal"
                  value={
                    vehicle.year && !vehicleYears().slice(0, 6).includes(vehicle.year)
                      ? vehicle.year
                      : ''
                  }
                  onChange={(event) => {
                    const next = Number(event.target.value);
                    if (!next) return;
                    updateVehicle(chooseYear(vehicle, next));
                  }}
                >
                  <option value="">Choose a year</option>
                  {vehicleYears()
                    .slice(6)
                    .map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                </select>
              </label>
            </div>
            <div>
              <p className="text-sm font-semibold">Make</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {popularMakes.map((make) => (
                  <button
                    key={make}
                    type="button"
                    className={chip(vehicle.make === make && !vehicle.makeIsOther)}
                    onPointerDown={(event) => {
                      event.preventDefault();
                      updateVehicle(chooseListedMake(vehicle, make));
                      setMakeQuery('');
                      setMakeFocused(false);
                    }}
                  >
                    {vehicle.make === make && !vehicle.makeIsOther ? (
                      <span aria-hidden="true">✓ </span>
                    ) : null}
                    {make}
                  </button>
                ))}
                <button
                  type="button"
                  className={chip(vehicle.makeIsOther)}
                  onClick={() =>
                    updateVehicle({
                      make: '',
                      makeIsOther: true,
                      model: '',
                      modelIsOther: true,
                      sizeId: null,
                      showSizes: false,
                    })
                  }
                >
                  {vehicle.makeIsOther ? <span aria-hidden="true">✓ </span> : null}
                  {OTHER_MAKE}
                </button>
              </div>
              {vehicle.makeIsOther ? (
                <input
                  className="mt-3 min-h-12 w-full rounded-2xl border border-line px-4 text-base font-normal"
                  value={vehicle.make}
                  maxLength={80}
                  autoComplete="off"
                  aria-label="Make"
                  placeholder="Type the make"
                  onChange={(event) =>
                    updateVehicle({
                      make: event.target.value,
                      model: '',
                      sizeId: null,
                      showSizes: false,
                    })
                  }
                />
              ) : (
                <>
                  <label className="mt-3 grid gap-1 text-sm font-semibold">
                    Search all makes
                    <input
                      className="min-h-12 rounded-2xl border border-line px-4 text-base font-normal"
                      value={makeFocused ? makeQuery : vehicle.make}
                      placeholder={vehicle.make || 'Search all makes'}
                      onFocus={() => {
                        setMakeFocused(true);
                        setMakeQuery('');
                      }}
                      onBlur={() => setMakeFocused(false)}
                      onChange={(event) => setMakeQuery(event.target.value)}
                      role="combobox"
                      aria-expanded={makeFocused && makeQuery.length > 0}
                      aria-controls="make-list"
                      aria-autocomplete="list"
                    />
                  </label>
                  {makeFocused && makeQuery ? (
                    <ul
                      id="make-list"
                      role="listbox"
                      className="mt-2 max-h-48 overflow-auto rounded-2xl border border-line"
                    >
                      {makesForQuery(makeQuery)
                        .slice(0, 40)
                        .map((make) => (
                          <li key={make}>
                            <button
                              type="button"
                              className="min-h-11 w-full px-4 text-left"
                              onPointerDown={(event) => {
                                event.preventDefault();
                                updateVehicle(chooseListedMake(vehicle, make));
                                setMakeQuery('');
                                setMakeFocused(false);
                              }}
                            >
                              {make}
                            </button>
                          </li>
                        ))}
                    </ul>
                  ) : null}
                </>
              )}
            </div>
            {vehicle.make.trim() ? (
              <div>
                <p className="text-sm font-semibold">Model</p>
                {vehicle.makeIsOther || vehicle.modelIsOther || modelsUnavailable ? (
                  <>
                    {modelsUnavailable && !vehicle.makeIsOther ? (
                      <p className="mt-2 text-sm text-ink/70">
                        The model list isn’t available right now. Type the model.
                      </p>
                    ) : null}
                    <input
                      className="mt-3 min-h-12 w-full rounded-2xl border border-line px-4 text-base font-normal"
                      value={vehicle.model}
                      maxLength={80}
                      autoComplete="off"
                      aria-label="Model"
                      placeholder="Type the model"
                      onChange={(event) => chooseCustomModel(event.target.value)}
                    />
                  </>
                ) : (
                  <>
                    {modelsLoading ? (
                      <p className="mt-2 text-sm" role="status">
                        Looking up models…
                      </p>
                    ) : null}
                    <div className="mt-2 flex flex-wrap gap-2">
                      {(popularModels[vehicle.make] ?? [])
                        .filter((model) => models.includes(model))
                        .map((model) => (
                          <button
                            key={model}
                            type="button"
                            className={chip(vehicle.model === model)}
                            onPointerDown={(event) => {
                              event.preventDefault();
                              chooseModel(model);
                              setModelFocused(false);
                            }}
                          >
                            {vehicle.model === model ? <span aria-hidden="true">✓ </span> : null}
                            {model}
                          </button>
                        ))}
                      <button
                        type="button"
                        className={chip(false)}
                        onPointerDown={(event) => {
                          event.preventDefault();
                          updateVehicle({
                            model: '',
                            modelIsOther: true,
                            sizeId: null,
                            showSizes: false,
                          });
                          setModelFocused(false);
                        }}
                      >
                        {OTHER_MODEL}
                      </button>
                    </div>
                    <label className="mt-3 grid gap-1 text-sm font-semibold">
                      Search models
                      <input
                        className="min-h-12 rounded-2xl border border-line px-4 text-base font-normal"
                        value={modelFocused ? modelQuery : vehicle.model}
                        placeholder={vehicle.model || 'Search models'}
                        onFocus={() => {
                          setModelFocused(true);
                          setModelQuery('');
                        }}
                        onBlur={() => setModelFocused(false)}
                        onChange={(event) => setModelQuery(event.target.value)}
                        role="combobox"
                        aria-expanded={modelFocused && modelQuery.length > 0}
                        aria-controls="model-list"
                        aria-autocomplete="list"
                      />
                    </label>
                    {modelFocused && modelQuery ? (
                      <ul
                        id="model-list"
                        role="listbox"
                        className="mt-2 max-h-48 overflow-auto rounded-2xl border border-line"
                      >
                        {models
                          .filter((model) => model.toLowerCase().includes(modelQuery.toLowerCase()))
                          .map((model) => (
                            <li key={model}>
                              <button
                                type="button"
                                className="min-h-11 w-full px-4 text-left"
                                onPointerDown={(event) => {
                                  event.preventDefault();
                                  chooseModel(model);
                                  setModelFocused(false);
                                }}
                              >
                                {model}
                              </button>
                            </li>
                          ))}
                      </ul>
                    ) : null}
                    {!modelsLoading && models.length === 0 ? (
                      <p className="mt-2 text-sm">
                        No models came back for that year. Choose Other model and type it.
                      </p>
                    ) : null}
                  </>
                )}
              </div>
            ) : null}
            {vehicle.model ? (
              <label className="grid gap-1 text-sm font-semibold">
                Trim
                <span className="font-normal text-ink/70">Optional</span>
                <input
                  className="min-h-12 rounded-2xl border border-line px-4 text-base font-normal"
                  value={vehicle.trim}
                  maxLength={40}
                  autoComplete="off"
                  onChange={(event) => updateVehicle({ trim: event.target.value })}
                />
              </label>
            ) : null}
            {vehicle.model && vehicleNeedsQuote(vehicle) ? (
              <p
                className="rounded-2xl border border-line p-4 text-sm leading-relaxed"
                role="status"
              >
                Vans are quoted, not booked online. There is no deposit. Continue and we will save
                your request. Follow-up and news stay off unless you check them.
              </p>
            ) : null}
            {vehicle.model && !vehicleNeedsQuote(vehicle) ? (
              <p className="text-sm">
                {vehicle.sizeId
                  ? `Priced as ${sizes.find((item) => item.id === vehicle.sizeId)?.name}.`
                  : 'Choose the size. This model is not classified yet.'}{' '}
                <button
                  type="button"
                  className="font-semibold text-pine underline"
                  onClick={() => updateVehicle({ showSizes: true })}
                >
                  Change size
                </button>
              </p>
            ) : null}
            {vehicle.showSizes || (vehicle.model && !vehicle.sizeId) ? (
              <div role="radiogroup" aria-label="Vehicle size" className="grid gap-2">
                {sizes.map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    role="radio"
                    aria-checked={vehicle.sizeId === size.id}
                    className={`min-h-14 rounded-2xl border-2 px-4 text-left ${vehicle.sizeId === size.id ? 'border-pine bg-[#364E9B14]' : 'border-line'}`}
                    onClick={() =>
                      updateVehicle({ sizeId: size.id, showSizes: false, sizeTouched: true })
                    }
                  >
                    <span className="block font-semibold">{size.name}</span>
                    <span className="text-sm text-ink/70">{size.description}</span>
                  </button>
                ))}
              </div>
            ) : null}
            <button
              type="button"
              className="min-h-12 rounded-full bg-pine font-semibold text-paper disabled:opacity-40"
              disabled={
                !zipOk ||
                vehicles.some(
                  (item) =>
                    (!item.sizeId && !vehicleNeedsQuote(item)) ||
                    (!item.restored && (!item.year || !item.make.trim() || !item.model.trim())),
                )
              }
              onClick={() => {
                track('vehicle_identified', { vehicles: vehicles.length });
                setStep(1);
              }}
            >
              {vehicles.some((item) => vehicleNeedsQuote(item)) || areaWelcome?.requestQuote
                ? 'Request a quote'
                : 'Continue'}
            </button>
          </div>
        ) : null}

        {!quoteSaved && steps[step]?.id === 'contact' ? (
          <form className="mt-6 grid gap-4" onSubmit={saveContact}>
            <div className="rounded-2xl border border-line bg-paper p-4 text-sm leading-relaxed">
              <p className="font-semibold">Saved when you submit</p>
              <p className="mt-1">
                Your name, mobile number, and email are stored only after you press the button, so
                you can resume this booking later. Nothing from these fields is kept before that.
                Follow-up and news stay off unless you check them. News is not required.
              </p>
            </div>
            <Field
              label="Name"
              name="name"
              autoComplete="name"
              value={contactName}
              onChange={setContactName}
            />
            <Field
              label="Mobile number"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={contactPhone}
              onChange={setContactPhone}
            />
            <Field
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              value={contactEmail}
              onChange={setContactEmail}
            />
            <label className="flex min-h-11 items-start gap-3 text-sm">
              <input
                type="checkbox"
                className="mt-1"
                checked={followUp}
                onChange={(event) => setFollowUp(event.target.checked)}
              />
              <span>Email or text me if I leave this booking unfinished. I can opt out.</span>
            </label>
            <label className="flex min-h-11 items-start gap-3 text-sm">
              <input
                type="checkbox"
                className="mt-1"
                checked={marketing}
                onChange={(event) => setMarketing(event.target.checked)}
              />
              <span>Send me occasional news from BAM. This is not required to continue.</span>
            </label>
            <button
              className="min-h-12 rounded-full bg-pine font-semibold text-paper"
              disabled={pending}
            >
              {pending ? 'Saving…' : 'Save and see prices'}
            </button>
          </form>
        ) : null}

        {!quoteSaved && steps[step]?.id === 'service' ? (
          <div className="mt-6 grid gap-4">
            {vehicleTabs}
            <p className="text-sm">{conditionPrompt}</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Vehicle condition">
              {conditionChoices.map((choice) => {
                const on = choice.id === 'petHair' ? vehicle.petHair : vehicle.soil === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    aria-pressed={on}
                    className={chip(on)}
                    onClick={() => {
                      if (choice.id === 'petHair') {
                        const next = !vehicle.petHair;
                        updateVehicle({
                          petHair: next,
                          petDeclined: false,
                          addonIds: next
                            ? vehicle.addonIds
                            : vehicle.addonIds.filter(
                                (id) => addons.find((item) => item.id === id)?.slug !== 'pet-hair',
                              ),
                        });
                        return;
                      }
                      updateVehicle({ soil: vehicle.soil === choice.id ? null : choice.id });
                    }}
                  >
                    {on ? <span aria-hidden="true">✓ </span> : null}
                    {choice.label}
                  </button>
                );
              })}
            </div>
            {recommendation.primarySlug &&
            recommendation.primarySlug !== 'deluxe' &&
            !replacesPopularDefault(recommendation) ? (
              <p role="note" className="rounded-2xl border border-line p-4 text-sm leading-relaxed">
                Deluxe Detail stays selected.
                {recommendation.whyBySlug[recommendation.primarySlug]
                  ? ` ${catalogServices.find((service) => service.slug === recommendation.primarySlug)?.name} also fits: ${recommendation.whyBySlug[recommendation.primarySlug]}`
                  : ''}{' '}
                Tap another service if you want it instead.
              </p>
            ) : null}
            {replacesPopularDefault(recommendation) ? (
              <p role="note" className="rounded-2xl border border-line p-4 text-sm">
                This vehicle needs an interior service, so that service is selected instead of
                Deluxe Detail.
              </p>
            ) : null}
            <div className="grid gap-3">
              {orderedServices.map((service) => {
                const price = vehicle.sizeId ? service.prices[vehicle.sizeId] : null;
                const selected = vehicle.serviceId === service.id;
                return (
                  <div
                    key={service.id}
                    className={`rounded-3xl border-2 ${selected ? 'border-pine bg-[#364E9B14]' : 'border-line bg-paper'}`}
                  >
                    <button
                      type="button"
                      aria-pressed={selected}
                      className="min-h-20 w-full p-4 text-left"
                      onClick={() => {
                        const pet = addons.find((item) => item.slug === 'pet-hair');
                        const addonIds =
                          vehicle.petHair && pet && !vehicle.petDeclined
                            ? [...new Set([...vehicle.addonIds, pet.id])]
                            : vehicle.addonIds;
                        updateVehicle({ serviceId: service.id, serviceChosen: true, addonIds });
                        track('service_selected', { service: service.slug });
                      }}
                    >
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="font-semibold">
                          {selected ? <span aria-hidden="true">✓ </span> : null}
                          {service.name}
                          {service.popular ? (
                            <span className="ml-2 rounded-full bg-pine px-2 py-1 text-xs font-semibold text-paper">
                              Most popular
                            </span>
                          ) : null}
                        </span>
                        <span className="font-semibold tabular-nums">
                          {price === null || price === undefined ? '' : formatCents(price)}
                        </span>
                      </span>
                      <span className="mt-1 block text-sm text-ink/75">{service.summary}</span>
                    </button>
                    <details className="px-4 pb-4 text-sm">
                      <summary>What is included</summary>
                      <ul className="mt-2 list-disc pl-5">
                        {service.inclusions.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </details>
                  </div>
                );
              })}
            </div>
            <p className="text-sm leading-relaxed">{policies.headliner}</p>
            {vehicles.some((item) => !item.serviceId) ? (
              <p className="text-sm" role="status">
                Choose a service for each vehicle.
              </p>
            ) : null}
            <button
              type="button"
              className="min-h-12 rounded-full bg-pine font-semibold text-paper disabled:opacity-40"
              disabled={vehicles.some((item) => !item.serviceId)}
              onClick={() => setStep(3)}
            >
              Continue
            </button>
          </div>
        ) : null}

        {!quoteSaved && steps[step]?.id === 'addons' ? (
          <div className="mt-6 grid gap-3">
            {vehicleTabs}
            <p className="text-sm">
              Optional add-ons for {vehicle.model || `vehicle ${active + 1}`}. You can skip these.
            </p>
            {addons.map((addon) => {
              const on = vehicle.addonIds.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  aria-pressed={on}
                  className={`rounded-3xl border-2 p-4 text-left ${on ? 'border-pine bg-[#364E9B14]' : 'border-line'}`}
                  onClick={() => {
                    const next = on
                      ? vehicle.addonIds.filter((id) => id !== addon.id)
                      : [...vehicle.addonIds, addon.id];
                    updateVehicle({
                      addonIds: next,
                      petDeclined:
                        addon.slug === 'pet-hair' && vehicle.petHair ? on : vehicle.petDeclined,
                    });
                  }}
                >
                  <span className="flex justify-between gap-3 font-semibold">
                    <span>
                      {on ? <span aria-hidden="true">✓ </span> : null}
                      {addon.name}
                      {catalogServices.find((service) => service.id === addon.id)?.popular ? (
                        <span className="ml-2 rounded-full bg-pine px-2 py-1 text-xs font-semibold text-paper">
                          Most popular upgrade
                        </span>
                      ) : null}
                    </span>
                    <span className="tabular-nums">{addon.priceLabel}</span>
                  </span>
                  <span className="mt-1 block text-sm text-ink/75">{addon.summary}</span>
                </button>
              );
            })}
            {showPetHairDecline({ reported: vehicle.petHair, declined: vehicle.petDeclined }) ? (
              <p role="note" className="rounded-2xl border border-line p-4 text-sm">
                {petHairDeclineNotice}
              </p>
            ) : null}
            <button
              type="button"
              className="min-h-12 rounded-full bg-pine font-semibold text-paper"
              onClick={() => {
                track('addons_selected', {
                  count: vehicles.reduce((sum, item) => sum + item.addonIds.length, 0),
                });
                setStep(4);
              }}
            >
              Continue
            </button>
          </div>
        ) : null}

        {!quoteSaved && steps[step]?.id === 'address' ? (
          <form
            className="mt-6 grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              track('address_verified', { pending: travel?.pending === true });
              setStep(5);
            }}
          >
            <Field
              label="Street address"
              name="address"
              autoComplete="street-address"
              value={address}
              onChange={setAddress}
            />
            <Field
              label="City"
              name="city"
              autoComplete="address-level2"
              value={city}
              onChange={setCity}
            />
            <Field
              label="ZIP code"
              name="addressZip"
              autoComplete="postal-code"
              value={addressZip || zip}
              onChange={(value) => {
                const next = value.replace(/\D/g, '').slice(0, 5);
                setAddressZip(next);
                if (next.length === 5) applyAddressZip(next);
              }}
            />
            <label className="grid gap-1 text-sm font-semibold">
              Access information, optional
              <textarea
                className="rounded-2xl border border-line px-4 py-3 font-normal"
                data-clarity-mask="true"
                value={access}
                onChange={(event) => setAccess(event.target.value)}
              />
            </label>
            <div role="radiogroup" aria-label="Will you be present" className="flex gap-2">
              {(['yes', 'no'] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={present === value}
                  className={chip(present === value)}
                  onClick={() => setPresent(value)}
                >
                  {value === 'yes' ? 'I will be there' : 'I will not be there'}
                </button>
              ))}
            </div>
            {!present ? (
              <p className="text-sm" role="status">
                Tell us if you will be there. Access notes are optional.
              </p>
            ) : null}
            <p className="rounded-2xl border border-line p-4 text-sm leading-relaxed" role="status">
              {zipMessage ?? 'The travel fee is based on the ZIP.'}
              {feeChangeNote ? ` ${feeChangeNote}` : ''}
            </p>
            <button
              className="min-h-12 rounded-full bg-pine font-semibold text-paper disabled:opacity-40"
              disabled={
                !address.trim() || !city.trim() || !present || !/^\d{5}$/.test(addressZip || zip)
              }
            >
              Continue to times
            </button>
          </form>
        ) : null}

        {!quoteSaved && steps[step]?.id === 'time' ? (
          <div className="mt-6 grid gap-4">
            <p className="text-sm">{demoAvailabilityLabel}</p>
            <label className="flex min-h-11 items-start gap-3 text-sm">
              <input
                type="checkbox"
                className="mt-1"
                checked={arrivalAcknowledged}
                onChange={(event) => setArrivalAcknowledged(event.target.checked)}
              />
              <span>I understand that all appointments have a 2-hour arrival window.</span>
            </label>
            {petHairTimeUnspecified ? (
              <p className="text-sm" role="note">
                Pet hair removal has no set duration, so it is not added to the fit check.
              </p>
            ) : null}
            {travel ? (
              <p className="text-sm" role="status">
                {travel.pending
                  ? 'Travel for this ZIP needs a quote. It is based on the ZIP.'
                  : `Travel ${formatCents(travel.feeCents)} for this visit. The travel fee is based on the ZIP.`}
              </p>
            ) : null}
            {soonest.length === 0 ? (
              <p className="rounded-2xl border border-line p-4 text-sm" role="status">
                No open windows in this preview. Go back and check the ZIP, or call BAM to find a
                time.
              </p>
            ) : (
              <div className="grid gap-2" role="radiogroup" aria-label="Earliest windows">
                {soonest.map((window) => (
                  <button
                    key={window.start}
                    type="button"
                    className={`min-h-14 rounded-2xl border-2 px-4 text-left ${hold?.start === window.start ? 'border-pine bg-[#364E9B14]' : 'border-line'}`}
                    disabled={pending || !arrivalAcknowledged}
                    onClick={() => pickWindow(window)}
                  >
                    {hold?.start === window.start ? <span aria-hidden="true">✓ </span> : null}
                    {window.when}
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              className="font-semibold text-pine underline"
              onClick={() => setMoreDates((value) => !value)}
            >
              {moreDates ? 'Hide dates' : 'See more dates'}
            </button>
            {moreDates ? (
              <div className="grid gap-4">
                {days.map((day) => (
                  <div key={day.date}>
                    <h2 className="text-sm font-semibold">{day.date}</h2>
                    <div className="mt-2 grid gap-2">
                      {day.windows.map((window) => (
                        <button
                          key={window.start}
                          type="button"
                          disabled={!window.available || pending || !arrivalAcknowledged}
                          className="min-h-12 rounded-2xl border border-line px-4 text-left disabled:opacity-40"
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
          </div>
        ) : null}

        {!quoteSaved && steps[step]?.id === 'review' ? (
          <div className="mt-6 grid gap-4">
            <Summary
              quote={quote}
              vehicles={vehicles}
              sizes={sizes}
              travelLabel={zipMessage}
              hold={hold?.label ?? null}
            />
            <ul className="grid gap-2 text-sm">
              {steps.slice(0, 6).map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="font-semibold text-pine underline"
                    onClick={() => setStep(index)}
                  >
                    Edit {item.label.toLowerCase()}
                  </button>
                </li>
              ))}
            </ul>
            <p className="text-sm leading-relaxed">
              {policies.deposit} {policies.payment} {policies.cancellation} {policies.weather}
            </p>
            <p className="text-sm">
              A 25% deposit on {formatCents(total)} is {formatCents(deposit)}. This preview charges
              $1.00 in test mode. That $1.00 is not the 25% deposit.
            </p>
            <button
              type="button"
              className="text-sm font-semibold text-pine underline"
              onClick={() => setStep(5)}
            >
              Back
            </button>
            {paymentMode === 'mock' ? (
              <button
                type="button"
                className="min-h-12 rounded-full bg-pine font-semibold text-paper"
                onClick={async () => {
                  if (!booking) return;
                  await fetch('/api/payments/mock-confirm', {
                    method: 'POST',
                    headers: { 'content-type': 'application/json' },
                    body: JSON.stringify({
                      bookingId: booking.id,
                      confirmationToken: booking.token,
                    }),
                  });
                  track('deposit_succeeded', { test: true });
                  track('booking_confirmed', { test: true });
                  window.location.assign('/book/confirmed');
                }}
              >
                Place the $1.00 test deposit
              </button>
            ) : null}
            {paymentMode === 'test' && publishableKey && clientSecret ? (
              <StripePay
                publishableKey={publishableKey}
                clientSecret={clientSecret}
                onPaid={() => {
                  track('deposit_succeeded', { test: true });
                  track('booking_confirmed', { test: true });
                  window.location.assign('/book/confirmed');
                }}
              />
            ) : null}
          </div>
        ) : null}

        {!quoteSaved && step > 0 && step < 6 ? (
          <button
            type="button"
            className="mt-6 text-sm font-semibold text-pine underline"
            onClick={() => setStep((value) => value - 1)}
          >
            Back
          </button>
        ) : null}
      </main>
      <aside className="hidden lg:block">
        {showSummary ? (
          <div className="sticky top-6 rounded-3xl border border-line bg-paper p-4">
            <Summary
              quote={quote}
              vehicles={vehicles}
              sizes={sizes}
              travelLabel={zipMessage}
              hold={hold?.label ?? null}
            />
          </div>
        ) : travel ? (
          <p className="sticky top-6 rounded-3xl border border-line bg-paper p-4 text-sm leading-relaxed">
            {zipMessage}
          </p>
        ) : (
          <p className="sticky top-6 text-sm text-ink/70">
            Prices for your vehicle appear after you choose a service.
          </p>
        )}
      </aside>
      {showSummary || travel ? (
        <div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper p-3 lg:hidden"
          aria-live="polite"
        >
          <div className="mx-auto grid max-w-xl grid-cols-2 gap-3 text-sm font-semibold">
            {showSummary ? (
              <>
                <span>Total {formatCents(total)}</span>
                <span className="text-right">Deposit {formatCents(deposit)}</span>
              </>
            ) : (
              <>
                <span>
                  Travel {travel?.pending ? 'Quote' : formatCents(travel?.feeCents ?? null)}
                </span>
                <span className="text-right">Based on the ZIP</span>
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function chip(on: boolean): string {
  return `min-h-11 rounded-full border-2 px-4 text-sm font-semibold ${on ? 'border-pine bg-[#364E9B14]' : 'border-line bg-paper'}`;
}

function Field({
  label,
  name,
  type = 'text',
  autoComplete,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <label className="grid gap-1 text-sm font-semibold">
      {label}
      <input
        className="min-h-12 rounded-2xl border border-line px-4 font-normal"
        name={name}
        type={type}
        autoComplete={autoComplete}
        data-clarity-mask="true"
        required
        value={value}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
      />
    </label>
  );
}

function Summary({
  quote,
  vehicles,
  sizes,
  travelLabel,
  hold,
}: {
  quote: ReturnType<typeof quoteVisit> | null;
  vehicles: VehicleDraft[];
  sizes: Array<{ id: SizeClassId; name: string }>;
  travelLabel: string | null;
  hold: string | null;
}) {
  if (!quote) return <p className="text-sm">Choose a service to see the price.</p>;
  return (
    <div className="grid gap-2 text-sm">
      {vehicles.map((item, index) => {
        const service = catalogServices.find((entry) => entry.id === item.serviceId);
        const size = sizes.find((entry) => entry.id === item.sizeId);
        const priced = quote.vehicles[index];
        return (
          <p key={item.key}>
            Vehicle {index + 1}
            {item.model ? ` · ${item.model}` : ''}
            {item.trim ? ` · ${item.trim}` : ''}
            {size ? ` · ${size.name}` : ''}
            {service ? ` · ${service.name}` : ''} {formatCents(priced?.subtotalCents ?? null)}
            {priced && priced.discountCents > 0
              ? ` · 10% off −${formatCents(priced.discountCents)}`
              : ''}
          </p>
        );
      })}
      <p>
        {quote.travelPending
          ? 'Travel for this ZIP needs a quote. One fee covers the visit.'
          : `Travel ${formatCents(quote.travelFeeCents)} once for the visit. The travel fee is based on the ZIP.`}
      </p>
      {quote.travelPending && travelLabel ? <p>{travelLabel}</p> : null}
      {hold ? <p>Window {hold}</p> : null}
      <p className="font-semibold">Total {formatCents(quote.subtotalCents)}</p>
      <p className="font-semibold">25% deposit {formatCents(quote.calculatedDepositCents)}</p>
      <p>
        Balance{' '}
        {formatCents(
          quote.subtotalCents !== null && quote.calculatedDepositCents !== null
            ? quote.subtotalCents - quote.calculatedDepositCents
            : null,
        )}
      </p>
    </div>
  );
}
