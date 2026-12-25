/** Typed marketing events. Nothing here sends data by itself. */

export const marketingEventNames = [
  'page_view',
  'announcement_click',
  'service_page_view',
  'booking_started',
  'vehicle_identified',
  'contact_step_reached',
  'contact_submitted',
  'service_pricing_viewed',
  'vehicle_selected',
  'condition_assessment_completed',
  'pricing_viewed',
  'service_selected',
  'addon_selected',
  'addons_selected',
  'address_verified',
  'appointment_selected',
  'lead_submitted',
  'phone_or_text_click',
  'checkout_started',
  'deposit_paid',
  'deposit_succeeded',
  'booking_confirmed',
  'service_completed',
  'actual_revenue_recorded',
  'repeat_customer_activity',
] as const;

export type MarketingEventName = (typeof marketingEventNames)[number];

const blockedKey =
  /email|phone|address|street|city|postal|region|access|card|token|password|secret|ssn|firstname|lastname|fullname/i;
const blockedValue = /@|\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/;

export function analyticsMaySend(input: {
  analyticsEnabled: boolean;
  production: boolean;
}): boolean {
  return input.analyticsEnabled === true && input.production === true;
}

/** Drops PII, payment fields, and anything that is not a short scalar. */
export function sanitizeEventProperties(
  input: Record<string, unknown>,
): Record<string, string | number | boolean | null> {
  const clean: Record<string, string | number | boolean | null> = {};
  for (const [key, value] of Object.entries(input)) {
    if (blockedKey.test(key)) continue;
    if (typeof value === 'string') {
      if (blockedValue.test(value) || value.length > 120) continue;
      clean[key] = value;
      continue;
    }
    if (typeof value === 'number' && Number.isFinite(value)) clean[key] = value;
    else if (typeof value === 'boolean' || value === null) clean[key] = value;
  }
  return clean;
}

export function marketingPayload(input: {
  name: MarketingEventName;
  eventId: string;
  page: string;
  properties?: Record<string, unknown>;
  utm?: Record<string, string | null>;
}): Record<string, string | number | boolean | null> {
  return sanitizeEventProperties({
    name: input.name,
    event_id: input.eventId,
    page: input.page,
    utm_source: input.utm?.utm_source ?? null,
    utm_medium: input.utm?.utm_medium ?? null,
    utm_campaign: input.utm?.utm_campaign ?? null,
    utm_content: input.utm?.utm_content ?? null,
    ...input.properties,
  });
}
