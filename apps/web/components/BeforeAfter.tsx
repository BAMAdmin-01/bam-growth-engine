'use client';

import Image from 'next/image';
import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import {
  beforeAfterPairs,
  beforeAfterVehicles,
  type BeforeAfterPair,
  type BeforeAfterVehicleId,
} from '@/content/before-after-pairs';

type Filter = 'all' | BeforeAfterVehicleId;

function clamp(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function BeforeAfter({ pairs = beforeAfterPairs }: { pairs?: BeforeAfterPair[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const visible = useMemo(
    () => (filter === 'all' ? pairs : pairs.filter((pair) => pair.vehicleId === filter)),
    [filter, pairs],
  );
  const pair = visible[index] ?? visible[0];
  if (!pair) return null;

  function show(nextIndex: number) {
    const count = visible.length;
    if (count === 0) return;
    setIndex((nextIndex + count) % count);
    setPosition(50);
  }

  function chooseFilter(next: Filter) {
    setFilter(next);
    setIndex(0);
    setPosition(50);
  }

  function positionFromClientX(clientX: number) {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // A synthetic pointer event may not own the pointer.
    }
    positionFromClientX(event.clientX);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return;
    positionFromClientX(event.clientX);
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    dragging.current = false;
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // The pointer may already be released.
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((value) => clamp(value - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((value) => clamp(value + 5));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(100);
    }
  }

  return (
    <div className="grid gap-4 pb-20 md:pb-0">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by vehicle">
        {beforeAfterVehicles.map((vehicle) => {
          const on = filter === vehicle.id;
          return (
            <button
              key={vehicle.id}
              type="button"
              aria-pressed={on}
              className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
                on ? 'bg-pine text-paper' : 'border border-line bg-paper text-ink'
              }`}
              onClick={() => chooseFilter(vehicle.id)}
            >
              {vehicle.label}
            </button>
          );
        })}
      </div>

      <div className="mx-auto w-full max-w-[min(100%,calc(min(68vh,620px)*0.75))]">
        <div
          ref={frame}
          role="slider"
          tabIndex={0}
          aria-label={`Compare before and after: ${pair.vehicle}, ${pair.area}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={position}
          aria-valuetext={`${position}% before`}
          className="relative aspect-[3/4] touch-pan-y overflow-hidden rounded-3xl bg-ink outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
        >
          <Image
            data-ba-after
            src={pair.after.src}
            alt={pair.after.alt}
            width={pair.after.width}
            height={pair.after.height}
            className="absolute inset-0 h-full w-full object-contain"
            sizes="(max-width: 768px) 100vw, 480px"
            priority
          />
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              data-ba-before
              src={pair.before.src}
              alt={pair.before.alt}
              width={pair.before.width}
              height={pair.before.height}
              className="absolute inset-0 h-full w-full object-contain"
              sizes="(max-width: 768px) 100vw, 480px"
              priority
            />
          </div>
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-paper">
            BEFORE
          </span>
          <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-paper/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-ink">
            AFTER
          </span>
          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-paper"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-paper bg-pine text-sm font-semibold text-paper shadow-md">
              ← →
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-start justify-between gap-3">
        <p className="text-sm leading-relaxed">
          <span className="font-semibold">{pair.vehicle}</span>
          <span className="text-ink/70"> · {pair.service} · {pair.area}</span>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-lg"
            aria-label="Previous pair"
            onClick={() => show(index - 1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-lg"
            aria-label="Next pair"
            onClick={() => show(index + 1)}
          >
            ›
          </button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Choose a pair">
        {visible.map((item, itemIndex) => {
          const on = itemIndex === index;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              aria-label={`${item.vehicle}, ${item.area}`}
              className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border ${
                on ? 'border-pine ring-2 ring-pine' : 'border-line'
              }`}
              onClick={() => show(itemIndex)}
            >
              <Image
                src={item.after.src}
                alt={`${item.vehicle}, ${item.area}, after`}
                width={item.after.width}
                height={item.after.height}
                className="h-full w-full object-cover"
                sizes="64px"
                loading="lazy"
              />
            </button>
          );
        })}
      </div>

      <a
        data-cta="book"
        href="/book?service=interior-deluxe"
        className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[#FFF212] px-5 text-base font-semibold text-pine hover:bg-[#F2E600] sm:w-auto sm:self-start sm:px-8"
      >
        Book Deluxe Interior
      </a>
    </div>
  );
}
