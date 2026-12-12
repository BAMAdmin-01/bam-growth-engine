'use client';

import { useEffect } from 'react';
import { dispatchMarketingEvent } from '@/lib/dispatch-marketing-event';
import type { MarketingEventName } from '@/lib/marketing-events';

const ctaEvent: Record<string, MarketingEventName> = {
  book: 'booking_started',
  'book-service': 'service_selected',
  'sticky-book': 'booking_started',
  pricing: 'pricing_viewed',
  call: 'phone_or_text_click',
  text: 'phone_or_text_click',
};

function track(name: MarketingEventName, properties: Record<string, unknown>, gtm: boolean) {
  dispatchMarketingEvent(name, properties, { gtm });
}

/** Sends nothing unless the server says production analytics are on. GTM pushes only when the container is allowed. */
export function Analytics({ enabled, gtm }: { enabled: boolean; gtm: boolean }) {
  useEffect(() => {
    if (!enabled) return;
    track('page_view', {}, gtm);
    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target as HTMLElement;
          const service = node.dataset.service;
          if (service && !seen.has(`service:${service}`)) {
            seen.add(`service:${service}`);
            track('service_page_view', { service }, gtm);
          }
        }
      },
      { threshold: 0.4 },
    );
    document
      .querySelectorAll<HTMLElement>('[data-section="service"]')
      .forEach((node) => observer.observe(node));
    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-cta]');
      if (!target) return;
      const cta = target.dataset.cta ?? '';
      const name = ctaEvent[cta];
      if (!name) return;
      track(
        name,
        {
          cta,
          service: target.dataset.service ?? null,
        },
        gtm,
      );
    };
    document.addEventListener('click', onClick);
    return () => {
      observer.disconnect();
      document.removeEventListener('click', onClick);
    };
  }, [enabled, gtm]);
  return null;
}
