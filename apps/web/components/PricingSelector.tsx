'use client';

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import type { SizeClassId } from '@bam/booking-core/quote';
import { formatPrice, startingAtCents } from '@bam/db/catalog';
import {
  choiceFromHit,
  choiceFromSize,
  parseVehicleQuery,
  pricingSizeLabels,
  searchVehicles,
  type PricingChoice,
  type VehicleHit,
} from '@/lib/pricing-search';

const sizeOrder: SizeClassId[] = ['car', 'suv', 'truck', 'large_suv', 'large_truck', 'minivan'];

export function PricingSelector({
  choice,
  onChoice,
}: {
  choice: PricingChoice | null;
  onChoice: (choice: PricingChoice | null) => void;
}) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [sizesOpen, setSizesOpen] = useState(false);
  const [remoteHits, setRemoteHits] = useState<VehicleHit[]>([]);

  const localHits = useMemo(() => searchVehicles(query), [query]);
  const hits = remoteHits.length > 0 ? remoteHits : localHits;
  const fallbackIndex = hits.length;

  useEffect(() => {
    if (window.location.hash === '#pricing') {
      inputRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (!choice) return;
    if (choice.make && choice.model) setQuery(choice.label);
  }, [choice]);

  useEffect(() => {
    const { year, text } = parseVehicleQuery(query);
    const make = text.split(' ')[0] ?? '';
    if (!make || make.length < 2) {
      setRemoteHits([]);
      return;
    }
    const matchedMake = localHits[0]?.make;
    if (!matchedMake) {
      setRemoteHits([]);
      return;
    }
    const controller = new AbortController();
    const resolvedYear = year ?? new Date().getFullYear();
    void fetch(
      `/api/vehicle-models?make=${encodeURIComponent(matchedMake)}&year=${resolvedYear}`,
      { signal: controller.signal },
    )
      .then((response) => response.json())
      .then((payload: { models?: string[] }) => {
        const models = payload.models ?? [];
        if (models.length === 0) return;
        const needle = text.toLowerCase();
        const tokens = needle.split(' ').filter(Boolean);
        const next: VehicleHit[] = [];
        for (const model of models) {
          const hay = `${matchedMake} ${model}`.toLowerCase();
          if (!tokens.every((token) => hay.includes(token))) continue;
          const local = searchVehicles(`${resolvedYear} ${matchedMake} ${model}`, 1)[0];
          next.push(
            local ?? {
              year: resolvedYear,
              make: matchedMake,
              model,
              sizeId: null,
              quoteOnly: false,
              label: year ? `${year} ${matchedMake} ${model}` : `${matchedMake} ${model}`,
            },
          );
          if (next.length >= 8) break;
        }
        if (next.length > 0) setRemoteHits(next);
      })
      .catch(() => {
        if (!controller.signal.aborted) setRemoteHits([]);
      });
    return () => controller.abort();
  }, [query, localHits]);

  function pickHit(hit: VehicleHit) {
    const next = choiceFromHit(hit);
    if (!next) {
      setSizesOpen(true);
      setOpen(false);
      return;
    }
    onChoice(next);
    setQuery(hit.label);
    setOpen(false);
    setSizesOpen(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      setActive((value) => Math.min(value + 1, fallbackIndex));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((value) => Math.max(value - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (active >= hits.length) {
        setSizesOpen(true);
        setOpen(false);
        return;
      }
      const hit = hits[active];
      if (hit) pickHit(hit);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  return (
    <div id="pricing" className="scroll-mt-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">Upfront pricing</p>
        <h2 className="mt-2 font-serif text-3xl uppercase leading-none text-brand sm:mt-3 sm:text-5xl">
          PICK YOUR VEHICLE. SEE YOUR PRICE.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:mt-4 sm:text-base">
          Enter your year, make, and model and every price updates to your vehicle. 25% deposit holds
          your time; the balance is electronically invoiced when the job is done.
        </p>
        <p className="mt-3 text-sm font-semibold text-ink sm:text-base">
          Prices shown are for cars. Standalone services start at{' '}
          {formatPrice(startingAtCents).replace(/\.00$/, '')}.
        </p>
      </div>

      <div className="relative mx-auto mt-6 max-w-2xl">
        <label className="sr-only" htmlFor="pricing-vehicle">
          Year, make, and model
        </label>
        <input
          ref={inputRef}
          id="pricing-vehicle"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open ? `${listId}-${active}` : undefined}
          value={query}
          placeholder="Type your year, make, and model (e.g. 2022 BMW X5 or Ford F-150)"
          className="min-h-14 w-full rounded-full border border-line bg-paper px-5 text-base text-ink shadow-[0_8px_24px_rgba(32,32,32,0.06)] outline-none"
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(query.trim().length >= 2)}
          onKeyDown={onKeyDown}
        />
        {open && query.trim().length >= 2 ? (
          <ul
            id={listId}
            role="listbox"
            className="absolute z-20 mt-2 max-h-72 w-full overflow-auto rounded-3xl border border-line bg-paper py-2 shadow-[0_10px_30px_rgba(32,32,32,0.08)]"
          >
            {hits.map((hit, index) => (
              <li key={`${hit.make}-${hit.model}-${hit.year}`} role="presentation">
                <button
                  type="button"
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={active === index}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm ${
                    active === index ? 'bg-cream' : ''
                  }`}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => pickHit(hit)}
                >
                  <span className="font-semibold">{hit.label}</span>
                  <span className="text-ink/70">
                    {hit.quoteOnly
                      ? 'Quote'
                      : hit.sizeId
                        ? pricingSizeLabels[hit.sizeId]
                        : 'Pick a size'}
                  </span>
                </button>
              </li>
            ))}
            <li role="presentation">
              <button
                type="button"
                id={`${listId}-${fallbackIndex}`}
                role="option"
                aria-selected={active === fallbackIndex}
                className={`flex w-full px-4 py-3 text-left text-sm font-semibold text-pine ${
                  active === fallbackIndex ? 'bg-cream' : ''
                }`}
                onMouseEnter={() => setActive(fallbackIndex)}
                onClick={() => {
                  setSizesOpen(true);
                  setOpen(false);
                }}
              >
                I don&apos;t see my vehicle / Pick the closest size
              </button>
            </li>
          </ul>
        ) : null}
        <p className="mt-3 text-center text-sm text-ink/70">
          Prices start at the car rate and update to your vehicle.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            className="text-sm font-semibold text-pine underline"
            onClick={() => setSizesOpen((value) => !value)}
          >
            Don&apos;t see your vehicle? Pick the closest size.
          </button>
          {choice ? (
            <button
              type="button"
              className="text-sm font-semibold text-ink underline"
              onClick={() => {
                onChoice(null);
                setQuery('');
                setSizesOpen(false);
              }}
            >
              Clear
            </button>
          ) : null}
        </div>
        {sizesOpen ? (
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {sizeOrder.map((sizeId) => {
              const pressed = choice?.sizeId === sizeId && !choice.make;
              return (
                <button
                  key={sizeId}
                  type="button"
                  aria-pressed={pressed}
                  className={`min-h-12 rounded-full px-3 text-sm font-semibold ${
                    choice?.sizeId === sizeId
                      ? 'bg-pine text-paper'
                      : 'border border-line bg-paper text-ink'
                  }`}
                  onClick={() => {
                    onChoice(choiceFromSize(sizeId));
                    setQuery('');
                  }}
                >
                  {pricingSizeLabels[sizeId]}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}
