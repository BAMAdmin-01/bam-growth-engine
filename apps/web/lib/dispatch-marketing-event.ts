import { pushMarketingToDataLayer } from '@/lib/gtm';
import { marketingPayload, type MarketingEventName } from '@/lib/marketing-events';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, string | number | boolean | null>>;
  }
}

function utmFromLocation(): Record<string, string | null> {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source'),
    utm_medium: params.get('utm_medium'),
    utm_campaign: params.get('utm_campaign'),
    utm_content: params.get('utm_content'),
  };
}

/** True only after the production container has been written into the page. */
export function gtmIsLoaded(): boolean {
  return typeof document !== 'undefined' && document.querySelector('[data-bam-gtm]') !== null;
}

/**
 * Posts a typed event. Callers pass gtm only when the production container is allowed.
 * The events route still drops the body unless production analytics are on.
 */
export function dispatchMarketingEvent(
  name: MarketingEventName,
  properties: Record<string, unknown>,
  options: { gtm: boolean },
): void {
  const eventId = crypto.randomUUID();
  const page = window.location.pathname;
  const utm = utmFromLocation();
  if (options.gtm) {
    const layer = window.dataLayer ?? [];
    window.dataLayer = layer;
    pushMarketingToDataLayer(
      { name, eventId, page, properties, utm },
      (event) => layer.push(event),
      true,
    );
  }
  const body = JSON.stringify(marketingPayload({ name, eventId, page, properties, utm }));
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
