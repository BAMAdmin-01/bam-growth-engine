'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Pins the gift-card bar and the guarantee strip, and records their height for anchor offsets. */
export function StickyTopStrips({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const update = () => {
      document.documentElement.style.setProperty('--bam-sticky-top', `${node.offsetHeight}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--bam-sticky-top');
    };
  }, []);

  return (
    <div ref={ref} data-sticky-top className="z-40 md:sticky md:top-0">
      {children}
    </div>
  );
}

export function GuaranteeStrip() {
  return (
    <p
      data-guarantee-strip
      className="border-b border-line bg-paper px-2 py-0.5 text-center font-sans text-[11px] leading-tight sm:px-3 sm:py-2 sm:text-xs sm:leading-snug"
    >
      <span className="inline-block">24-hour satisfaction guarantee</span>
      {' · '}
      <span className="inline-block">You don&apos;t need to be home</span>
      {' · '}
      <span className="inline-block">We bring water, power & equipment</span>
    </p>
  );
}
