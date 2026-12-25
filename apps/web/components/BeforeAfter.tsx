'use client';

import Image from 'next/image';
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { beforeAfterPairs, type BeforeAfterPair } from '@/content/before-after-pairs';

/** Left side is Before. 67% keeps about two-thirds of the frame dirty. */
const START_POSITION = 67;

function clamp(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function BeforeAfter({
  pairs = beforeAfterPairs,
  tone = 'light',
}: {
  pairs?: BeforeAfterPair[];
  tone?: 'light' | 'dark';
}) {
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(START_POSITION);
  const [draggingView, setDraggingView] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const gesture = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    mode: 'pending' | 'drag' | 'scroll';
  } | null>(null);

  const pair = pairs[index] ?? pairs[0];
  if (!pair) return null;

  function show(nextIndex: number) {
    const count = pairs.length;
    if (count === 0) return;
    setIndex((nextIndex + count) % count);
    setPosition(START_POSITION);
  }

  function positionFromClientX(clientX: number) {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  }

  function beginDrag(event: PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    setDraggingView(true);
    swipeStart.current = null;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // A synthetic pointer event may not own the pointer.
    }
    positionFromClientX(event.clientX);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const fromHandle = Boolean((event.target as HTMLElement).closest('[data-ba-handle]'));
    gesture.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      mode: event.pointerType === 'mouse' || fromHandle ? 'drag' : 'pending',
    };
    if (gesture.current.mode !== 'drag') return;
    event.preventDefault();
    beginDrag(event);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const active = gesture.current;
    if (!active || active.pointerId !== event.pointerId || active.mode === 'scroll') return;
    if (active.mode === 'pending') {
      const dx = event.clientX - active.startX;
      const dy = event.clientY - active.startY;
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) >= Math.abs(dx)) {
        active.mode = 'scroll';
        return;
      }
      active.mode = 'drag';
      beginDrag(event);
    }
    if (!dragging.current) return;
    event.preventDefault();
    positionFromClientX(event.clientX);
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (gesture.current?.pointerId === event.pointerId) gesture.current = null;
    dragging.current = false;
    setDraggingView(false);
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
    <div className="grid gap-4">
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper text-3xl font-semibold leading-none text-[#111827] shadow-sm"
          aria-label="Previous pair"
          onClick={() => show(index - 1)}
        >
          ‹
        </button>
        <p className={`text-sm font-semibold ${tone === 'dark' ? 'text-paper' : 'text-ink'}`}>
          {index + 1} of {pairs.length}
        </p>
        <button
          type="button"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper text-3xl font-semibold leading-none text-[#111827] shadow-sm"
          aria-label="Next pair"
          onClick={() => show(index + 1)}
        >
          ›
        </button>
      </div>

      <p className={`text-center text-sm ${tone === 'dark' ? 'text-paper/80' : 'text-ink/70'}`}>
        Drag to compare. {pair.tab}
      </p>

      <div
        className="mx-auto w-full max-w-[min(100%,calc(min(68vh,620px)*0.75))]"
        onPointerDown={(event) => {
          if ((event.target as HTMLElement).closest('[role="slider"]')) {
            swipeStart.current = null;
            return;
          }
          swipeStart.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={(event) => {
          const start = swipeStart.current;
          swipeStart.current = null;
          if (!start || dragging.current) return;
          if ((event.target as HTMLElement).closest('[role="slider"]')) return;
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
          show(dx < 0 ? index + 1 : index - 1);
        }}
      >
        <div
          ref={frame}
          role="slider"
          tabIndex={0}
          aria-label={`Compare before and after: ${pair.vehicle}, ${pair.area}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={position}
          aria-valuetext={`${position}% before`}
          className="relative aspect-[3/4] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-3xl bg-ink outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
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
            className="pointer-events-none absolute inset-0 h-full w-full object-contain"
            style={
              pair.alignAfter
                ? {
                    transformOrigin: '0 0',
                    transform: `matrix(${pair.alignAfter.a}, ${pair.alignAfter.c}, ${pair.alignAfter.b}, ${pair.alignAfter.d}, 0, 0)`,
                    left: `${pair.alignAfter.tx * 100}%`,
                    top: `${pair.alignAfter.ty * 100}%`,
                  }
                : undefined
            }
            sizes="(max-width: 768px) 100vw, 480px"
            draggable={false}
            priority
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              data-ba-before
              src={pair.before.src}
              alt={pair.before.alt}
              width={pair.before.width}
              height={pair.before.height}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain"
              sizes="(max-width: 768px) 100vw, 480px"
              draggable={false}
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
            <span
              data-ba-handle
              className={`pointer-events-auto absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 touch-none place-items-center rounded-full border-2 border-paper bg-pine text-sm font-semibold text-paper shadow-md ${
                draggingView ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              ← →
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-start justify-between gap-3">
        <p className="text-sm leading-relaxed">
          <span className="font-semibold">{pair.vehicle}</span>
          <span className={tone === 'dark' ? 'text-paper/80' : 'text-ink/70'}>
            {pair.service ? ` · ${pair.service}` : ''} · {pair.area}
          </span>
        </p>
        <p className={`text-sm font-semibold ${tone === 'dark' ? 'text-[#FFF212]' : 'text-pine'}`}>
          {pair.tab}
        </p>
      </div>
    </div>
  );
}
