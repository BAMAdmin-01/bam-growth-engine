'use client';

import { useMemo, useState } from 'react';
import {
  addons,
  formatFromPrice,
  formatPrice,
  lowestPriceCents,
  services,
  sizeClasses,
} from '@bam/db/catalog';
import type { SizeClassId } from '@bam/booking-core/quote';
import { lookupModelSize } from '@bam/booking-core';
import { vehicleYears } from '@/lib/vehicle-size';
import { OTHER_MAKE, OTHER_MODEL, popularMakes, vehicleMakes } from '@/lib/vehicle-catalog';
import { servicePhotos } from '@/content/photos';
import Image from 'next/image';

const groups = [
  { id: 'full', label: 'Full detailing' },
  { id: 'interior', label: 'Interior detailing' },
  { id: 'exterior', label: 'Exterior detailing' },
] as const;

const fieldClass = 'min-h-12 w-full border border-line bg-paper px-3 text-sm';

export function ServiceSelector() {
  const years = useMemo(() => vehicleYears(), []);
  const [group, setGroup] = useState<(typeof groups)[number]['id']>('full');
  const [year, setYear] = useState('');
  const [make, setMake] = useState('');
  const [makeIsOther, setMakeIsOther] = useState(false);
  const [model, setModel] = useState('');
  const [modelIsOther, setModelIsOther] = useState(false);
  const [models, setModels] = useState<string[]>([]);
  const [modelsUnavailable, setModelsUnavailable] = useState(false);
  const [sizeId, setSizeId] = useState<SizeClassId | ''>('');
  const [sizeTouched, setSizeTouched] = useState(false);

  async function loadModels(nextMake: string, nextYear: string, otherMake = false) {
    setModels([]);
    setModel('');
    setModelIsOther(otherMake);
    setModelsUnavailable(false);
    if (!nextMake || !nextYear || otherMake) return;
    try {
      const response = await fetch(
        `/api/vehicle-models?make=${encodeURIComponent(nextMake)}&year=${encodeURIComponent(nextYear)}`,
      );
      const payload = (await response.json()) as { models?: string[]; unavailable?: boolean };
      if (!response.ok || payload.unavailable) {
        setModelsUnavailable(true);
        setModelIsOther(true);
        return;
      }
      setModels(Array.isArray(payload.models) ? payload.models : []);
    } catch {
      setModelsUnavailable(true);
      setModelIsOther(true);
    }
  }

  function chooseModel(nextModel: string) {
    setModel(nextModel);
    if (!sizeTouched) {
      const mapped = lookupModelSize(make, nextModel, Number(year) || null);
      setSizeId(mapped?.sizeId ?? '');
    }
  }

  const listed = services.filter((service) => service.group === group && service.bookable);
  const petHair = addons.find((addon) => addon.slug === 'pet-hair');

  return (
    <div data-section="result">
      <div className="grid gap-3 sm:grid-cols-4">
        <label className="grid gap-1 text-sm font-semibold">
          Year
          <select
            className={fieldClass}
            value={year}
            onChange={(event) => {
              const next = event.target.value;
              setYear(next);
              void loadModels(make, next, makeIsOther);
            }}
          >
            <option value="">Year</option>
            {years.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          Make
          <select
            className={fieldClass}
            value={makeIsOther ? '__other__' : make}
            onChange={(event) => {
              const next = event.target.value;
              if (next === '__other__') {
                setMakeIsOther(true);
                setMake('');
                void loadModels('', year, true);
                return;
              }
              setMakeIsOther(false);
              setMake(next);
              void loadModels(next, year);
            }}
          >
            <option value="">Make</option>
            <optgroup label="Popular">
              {popularMakes.map((item) => (
                <option key={`popular-${item}`} value={item}>
                  {item}
                </option>
              ))}
            </optgroup>
            <optgroup label="All makes">
              {vehicleMakes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </optgroup>
            <option value="__other__">{OTHER_MAKE}</option>
          </select>
          {makeIsOther ? (
            <input
              className={fieldClass}
              value={make}
              maxLength={80}
              aria-label="Other make"
              onChange={(event) => {
                setMake(event.target.value);
                setModel('');
                setModelIsOther(true);
              }}
            />
          ) : null}
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          Model
          {makeIsOther || modelIsOther || modelsUnavailable ? (
            <input
              className={fieldClass}
              value={model}
              maxLength={80}
              aria-label="Model"
              placeholder={modelsUnavailable ? 'Type the model' : 'Model'}
              onChange={(event) => chooseModel(event.target.value)}
            />
          ) : (
            <select
              className={fieldClass}
              value={model}
              onChange={(event) => {
                if (event.target.value === '__other__') {
                  setModelIsOther(true);
                  setModel('');
                  setSizeId('');
                  return;
                }
                chooseModel(event.target.value);
              }}
            >
              <option value="">{models.length ? 'Model' : 'Choose year and make'}</option>
              {models.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
              <option value="__other__">{OTHER_MODEL}</option>
            </select>
          )}
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          Size
          <select
            className={fieldClass}
            value={sizeId}
            onChange={(event) => {
              setSizeTouched(true);
              setSizeId(event.target.value as SizeClassId | '');
            }}
          >
            <option value="">Choose a size</option>
            {sizeClasses.map((size) => (
              <option key={size.id} value={size.id}>
                {size.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-3 max-w-2xl text-sm text-ink/75">
        Prices start at the car rate and update when a size is selected. If the model is missing,
        pick the closest size. Pet hair removal
        {petHair ? ` is ${formatPrice(petHair.prices.car)}` : ''} and is not included unless you add
        it.
      </p>
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service type">
        {groups.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={group === item.id}
            className={`min-h-11 border px-4 text-sm font-semibold ${group === item.id ? 'border-pine bg-pine text-paper' : 'border-line bg-paper text-ink'}`}
            onClick={() => setGroup(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {servicePhotos[group].map((photo) => (
          <li key={photo.src}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              className="h-56 w-full object-cover"
              sizes="(max-width: 768px) 100vw, 480px"
            />
          </li>
        ))}
      </ul>
      <div className="mt-6 divide-y divide-line border-y border-line">
        {listed.map((service) => {
          const exact = sizeId ? service.prices[sizeId] : null;
          const price = exact
            ? formatPrice(exact)
            : formatFromPrice(lowestPriceCents(service.prices));
          const book = `/book?service=${service.slug}${sizeId ? `&size=${sizeId}` : ''}`;
          return (
            <article
              key={service.id}
              className="grid gap-4 rounded-3xl bg-paper p-5 shadow-[0_10px_30px_rgba(32,32,32,0.06)] md:grid-cols-[1.4fr_0.8fr]"
            >
              <div>
                <h3 className="font-serif text-3xl uppercase">{service.name}</h3>
                <p className="mt-2 text-sm font-semibold">{service.audience}</p>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/80">
                  {service.summary}
                </p>
                <ul className="mt-4 grid gap-2 text-sm">
                  {service.inclusions.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span
                        className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-pine text-xs text-paper"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60">
                  {exact ? 'Your price' : 'Starting price'}
                </p>
                <p className="mt-1 text-3xl font-semibold">{price}</p>
                <p className="mt-2 text-sm text-ink/70">
                  {service.durationLabel.replace('hours', 'hr').replace('hour', 'hr')} · We come to
                  you
                </p>
                <a
                  data-cta="book-service"
                  href={book}
                  className="mt-4 inline-flex min-h-12 items-center rounded-full bg-ink px-5 text-sm font-semibold text-paper"
                >
                  Book now
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
