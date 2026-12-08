'use client';

import { useEffect } from 'react';

const enabled = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true';

function track(name: string, detail: Record<string, string | null>) {
  if (!enabled) return;
  const body = JSON.stringify({ name, ...detail, page: window.location.pathname });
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

/** Section views and CTA clicks. Does nothing unless analytics is explicitly turned on. */
export function Analytics() {
  useEffect(() => {
    if (!enabled) return;
    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const section = (entry.target as HTMLElement).dataset.section;
          if (!section || seen.has(section)) continue;
          seen.add(section);
          track('section_view', { section });
        }
      },
      { threshold: 0.45 },
    );
    document
      .querySelectorAll<HTMLElement>('[data-section]')
      .forEach((node) => observer.observe(node));
    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-cta]');
      if (!target) return;
      track('cta_click', {
        cta: target.dataset.cta ?? 'unknown',
        section: target.closest<HTMLElement>('[data-section]')?.dataset.section ?? null,
      });
    };
    document.addEventListener('click', onClick);
    return () => {
      observer.disconnect();
      document.removeEventListener('click', onClick);
    };
  }, []);
  return null;
}
