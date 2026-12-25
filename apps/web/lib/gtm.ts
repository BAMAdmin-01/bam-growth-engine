import {
  GTM_CONTAINER_ID_PATTERN,
  PRODUCTION_GTM_CONTAINER_ID,
  isProductionTagId,
} from '@bam/integrations';
import { marketingPayload, type MarketingEventName } from './marketing-events';

export { PRODUCTION_GTM_CONTAINER_ID, GTM_CONTAINER_ID_PATTERN, isProductionTagId };

export type ConsentChoice = 'granted' | 'denied';

/** Defaults applied before the container script. Marketing stays denied. */
export const gtmConsentDefault = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  functionality_storage: 'denied',
  security_storage: 'granted',
  wait_for_update: 500,
} as const;

export interface GtmEnv {
  production: string | undefined;
  analyticsEnabled: string | undefined;
  containerId: string | undefined;
  /** Off unless this is exactly "true" and PRODUCTION is not "true". */
  stagingAnalyticsEnabled?: string | undefined;
  stagingContainerId?: string | undefined;
  /** Optional. Managed inside the staging container. Never a production measurement id. */
  stagingGa4MeasurementId?: string | undefined;
}

export type GtmDecision =
  | { load: false; reason: 'gated' | 'invalid_container' | 'production_id_in_staging' }
  | { load: true; containerId: string; environment: 'production' | 'staging' };

export function readGtmEnv(env: NodeJS.ProcessEnv = process.env): GtmEnv {
  return {
    production: env.PRODUCTION,
    analyticsEnabled: env.NEXT_PUBLIC_ANALYTICS_ENABLED,
    containerId: env.NEXT_PUBLIC_GTM_CONTAINER_ID,
    stagingAnalyticsEnabled: env.NEXT_PUBLIC_STAGING_ANALYTICS_ENABLED,
    stagingContainerId: env.NEXT_PUBLIC_GTM_STAGING_CONTAINER_ID,
    stagingGa4MeasurementId: env.NEXT_PUBLIC_GA4_STAGING_MEASUREMENT_ID,
  };
}

export function gtmContainerIdIsValid(value: string | undefined): value is string {
  return typeof value === 'string' && GTM_CONTAINER_ID_PATTERN.test(value.trim());
}

/**
 * One container, or none.
 * Production loads only when PRODUCTION and the production analytics flag are
 * both exactly "true". Staging loads only when PRODUCTION is not "true" and
 * the staging flag is exactly "true". A production tag id in a staging variable
 * is refused. The two containers cannot both be selected.
 */
export function resolveGtm(env: GtmEnv): GtmDecision {
  const productionRequested = env.production === 'true' && env.analyticsEnabled === 'true';
  const stagingRequested = env.production !== 'true' && env.stagingAnalyticsEnabled === 'true';
  if (productionRequested) {
    const id = env.containerId?.trim();
    if (!gtmContainerIdIsValid(id)) return { load: false, reason: 'invalid_container' };
    return { load: true, containerId: id, environment: 'production' };
  }
  if (!stagingRequested) return { load: false, reason: 'gated' };
  const stagingId = env.stagingContainerId?.trim();
  if (isProductionTagId(stagingId) || isProductionTagId(env.stagingGa4MeasurementId)) {
    console.warn('Refusing staging analytics because a production tag id was set.');
    return { load: false, reason: 'production_id_in_staging' };
  }
  if (!gtmContainerIdIsValid(stagingId)) return { load: false, reason: 'invalid_container' };
  return { load: true, containerId: stagingId, environment: 'staging' };
}

export function gtmConsentBootstrap(): string {
  const consent = JSON.stringify(gtmConsentDefault);
  return [
    'window.dataLayer=window.dataLayer||[];',
    'function gtag(){dataLayer.push(arguments);}',
    `gtag('consent','default',${consent});`,
  ].join('');
}

/** Consent defaults, then the container. One script so the order cannot be reordered. */
export function gtmBootstrapScript(containerId: string): string {
  return `${gtmConsentBootstrap()}(function(w,d,s,l,i){if(w.__bamGtm===i){return;}w.__bamGtm=i;w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${containerId}');`;
}

export function gtmLoaderSrc(containerId: string): string {
  return `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
}

export function gtmNoscriptSrc(containerId: string): string {
  return `https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(containerId)}`;
}

const seenEventIds = new Set<string>();

export function resetGtmEventDedup(): void {
  seenEventIds.clear();
}

let analyticsStorage: ConsentChoice = 'denied';

export function getAnalyticsStorage(): ConsentChoice {
  return analyticsStorage;
}

export function resetAnalyticsStorage(): void {
  analyticsStorage = 'denied';
}

export function updateConsent(
  next: Partial<Record<keyof Omit<typeof gtmConsentDefault, 'wait_for_update'>, ConsentChoice>>,
  push: (command: unknown[]) => void,
): void {
  if (next.analytics_storage) analyticsStorage = next.analytics_storage;
  push(['consent', 'update', next]);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('bam-consent'));
  }
}

/** One dataLayer push per event_id. Drops the event when GTM is not allowed. */
export function pushMarketingToDataLayer(
  input: {
    name: MarketingEventName;
    eventId: string;
    page: string;
    properties?: Record<string, unknown>;
    utm?: Record<string, string | null>;
  },
  push: (event: Record<string, string | number | boolean | null>) => void,
  allowed: boolean,
): boolean {
  if (!allowed) return false;
  const payload = marketingPayload(input);
  const eventId = payload.event_id;
  if (typeof eventId !== 'string' || eventId.length === 0 || seenEventIds.has(eventId)) {
    return false;
  }
  seenEventIds.add(eventId);
  push({ event: input.name, ...payload });
  return true;
}

/** Appends the container once. A second call sees data-bam-gtm and adds nothing. */
export function appendGtmMarkupOnce(
  existingHtml: string,
  markup: string,
  containerId: string,
): string {
  if (existingHtml.includes(`data-bam-gtm="${containerId}"`)) return existingHtml;
  return existingHtml + markup;
}

/** Keep the first script for each container id. */
export function keepFirstGtmScript<T extends { containerId: string }>(nodes: T[]): T[] {
  const seen = new Set<string>();
  return nodes.filter((node) => {
    if (seen.has(node.containerId)) return false;
    seen.add(node.containerId);
    return true;
  });
}
