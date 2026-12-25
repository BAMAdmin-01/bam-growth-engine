'use client';

import { useRef, useState, type ReactNode } from 'react';

export function Marquee({
  carousel,
  label,
  duration = '48s',
  children,
  copy,
}: {
  carousel: string;
  label: string;
  duration?: string;
  children: ReactNode;
  copy: ReactNode;
}) {
  const [paused, setPaused] = useState(false);
  const hovering = useRef(false);
  const focused = useRef(false);
  const touching = useRef(false);
  const sync = () => setPaused(hovering.current || focused.current || touching.current);

  return (
    <div
      data-carousel={carousel}
      className="bam-marquee-viewport overflow-hidden"
      tabIndex={0}
      aria-label={label}
      onMouseEnter={() => {
        hovering.current = true;
        sync();
      }}
      onMouseLeave={() => {
        hovering.current = false;
        sync();
      }}
      onFocusCapture={() => {
        focused.current = true;
        sync();
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          focused.current = false;
          sync();
        }
      }}
      onTouchStart={() => {
        touching.current = true;
        sync();
      }}
      onTouchEnd={() => {
        touching.current = false;
        sync();
      }}
      onTouchCancel={() => {
        touching.current = false;
        sync();
      }}
      onPointerDown={() => {
        touching.current = true;
        sync();
      }}
      onPointerUp={() => {
        touching.current = false;
        sync();
      }}
      onPointerCancel={() => {
        touching.current = false;
        sync();
      }}
    >
      <div
        className="bam-marquee flex w-max"
        data-paused={paused ? 'true' : 'false'}
        style={{ animationDuration: duration }}
      >
        {children}
        {copy}
      </div>
    </div>
  );
}
