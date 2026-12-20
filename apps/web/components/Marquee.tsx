'use client';

import { useState, type ReactNode } from 'react';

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
  const pause = () => setPaused(true);
  const resume = () => setPaused(false);

  return (
    <div
      data-carousel={carousel}
      className="bam-marquee-viewport overflow-hidden"
      tabIndex={0}
      aria-label={label}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocusCapture={pause}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) resume();
      }}
      onTouchStart={pause}
      onTouchEnd={resume}
      onTouchCancel={resume}
      onPointerDown={pause}
      onPointerUp={resume}
      onPointerCancel={resume}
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
