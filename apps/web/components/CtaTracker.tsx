'use client';

import { useEffect } from 'react';
import { ctaClickPayload, recordCtaClick, type CtaType } from '@/lib/cta-analytics';

const types = new Set<CtaType>(['primary', 'secondary', 'text_link']);

/** Records homepage CTA clicks. Booking starts are recorded later, inside /book. */
export function CtaTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-cta-track]');
      if (!target) return;
      const ctaType = target.dataset.ctaType;
      if (!ctaType || !types.has(ctaType as CtaType)) return;
      recordCtaClick(
        ctaClickPayload({
          sectionId: target.dataset.ctaSection ?? '',
          ctaText: target.dataset.ctaText ?? target.textContent?.trim() ?? '',
          ctaType: ctaType as CtaType,
          destination: target.dataset.ctaDestination ?? target.getAttribute('href') ?? '',
        }),
      );
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
