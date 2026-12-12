'use client';

import { useEffect } from 'react';
import { marketingPayload, type MarketingEventName } from '@/lib/marketing-events';

const ctaEvent: Record<string, MarketingEventName> = {
  book: 'booking_started',
  'book-service': 'service_selected',
  'sticky-book': 'booking_started',
  pricing: 'pricing_viewed',
  call: 'phone_or_text_click',
  text: 'phone_or_text_click',
};

function utmFromLocation(): Record<string, string | null> {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source'),
    utm_medium: params.get('utm_medium'),
    utm_campaign: params.get('utm_campaign'),
    utm_content: params.get('utm_content'),
  };
}

function track(name: MarketingEventName, properties: Record<string, unknown>) {
  const body = JSON.stringify(
    marketingPayload({
      name,
      eventId: crypto.randomUUID(),
      page: window.location.pathname,
      properties,
      utm: utmFromLocation(),
    }),
  );
  if (navigator.sendBeacon) {
    navigator.sendBeacon('/api/events', new Blob([body], { type: 'application/json' }));
    return;
  }
  void fetch('/api/events', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body,
    keepalive: true,
  });
}

/** Sends nothing unless the server says production analytics are on. */
export function Analytics({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled) return;
    track('page_view', {});
    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target as HTMLElement;
          const service = node.dataset.service;
          if (service && !seen.has(`service:${service}`)) {
            seen.add(`service:${service}`);
            track('service_page_view', { service });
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
      track(name, {
        cta,
        service: target.dataset.service ?? null,
      });
    };
    document.addEventListener('click', onClick);
    return () => {
      observer.disconnect();
      document.removeEventListener('click', onClick);
    };
  }, [enabled]);
  return null;
}
