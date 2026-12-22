export type CtaType = 'primary' | 'secondary' | 'text_link';

export interface CtaAttribution {
  source_section_id: string;
  source_cta_text: string;
  source_cta_type: CtaType;
  source_destination: string;
}

export const ctaAttributionKey = 'bam-cta-attribution';
export const bookingStartKey = 'bam-booking-start';
export const analyticsLogKey = 'bam-analytics-log';

export interface CtaClickPayload {
  event: 'cta_click';
  section_id: string;
  cta_text: string;
  cta_type: CtaType;
  destination: string;
}

export function ctaClickPayload(input: {
  sectionId: string;
  ctaText: string;
  ctaType: CtaType;
  destination: string;
}): CtaClickPayload {
  return {
    event: 'cta_click',
    section_id: input.sectionId,
    cta_text: input.ctaText,
    cta_type: input.ctaType,
    destination: input.destination,
  };
}

export function attributionFromCta(payload: CtaClickPayload): CtaAttribution {
  return {
    source_section_id: payload.section_id,
    source_cta_text: payload.cta_text,
    source_cta_type: payload.cta_type,
    source_destination: payload.destination,
  };
}

export function isBookingDestination(destination: string): boolean {
  return destination === '/book' || destination.startsWith('/book?');
}

function readJson<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function readCtaAttribution(): CtaAttribution | null {
  if (typeof sessionStorage === 'undefined') return null;
  const saved = readJson<CtaAttribution>(ctaAttributionKey);
  if (!saved?.source_section_id || !saved.source_cta_text) return null;
  return saved;
}

export function rememberCtaAttribution(payload: CtaClickPayload): void {
  if (!isBookingDestination(payload.destination)) return;
  sessionStorage.setItem(ctaAttributionKey, JSON.stringify(attributionFromCta(payload)));
}

export function readAnalyticsLog(): Array<Record<string, string>> {
  if (typeof sessionStorage === 'undefined') return [];
  return readJson<Array<Record<string, string>>>(analyticsLogKey) ?? [];
}

/** Records a structured event. Pushes to dataLayer only when the GTM container is on the page. */
export function recordMarketingEvent(
  name: 'cta_click' | 'booking_start' | 'booking_complete',
  properties: Record<string, string>,
): void {
  if (typeof window === 'undefined') return;
  const entry = { event: name, ...properties };
  const log = readAnalyticsLog();
  log.push(entry);
  sessionStorage.setItem(analyticsLogKey, JSON.stringify(log.slice(-40)));
  const gtmOn = document.querySelector('[data-bam-gtm]') !== null;
  if (!gtmOn) return;
  const layer = window.dataLayer ?? [];
  window.dataLayer = layer;
  layer.push(entry);
}

export function recordCtaClick(payload: CtaClickPayload): void {
  rememberCtaAttribution(payload);
  recordMarketingEvent('cta_click', {
    section_id: payload.section_id,
    cta_text: payload.cta_text,
    cta_type: payload.cta_type,
    destination: payload.destination,
  });
}

export function recordBookingStart(): void {
  if (sessionStorage.getItem(bookingStartKey) === '1') return;
  sessionStorage.setItem(bookingStartKey, '1');
  const source = readCtaAttribution();
  recordMarketingEvent('booking_start', {
    source_section_id: source?.source_section_id ?? '',
    source_cta_text: source?.source_cta_text ?? '',
  });
}

export function clearBookingStart(): void {
  sessionStorage.removeItem(bookingStartKey);
}

export function recordBookingComplete(): void {
  const source = readCtaAttribution();
  recordMarketingEvent('booking_complete', {
    source_section_id: source?.source_section_id ?? '',
    source_cta_text: source?.source_cta_text ?? '',
  });
}
