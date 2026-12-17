/**
 * BAM-owned production Google Tag Manager container.
 * Bailey created it on 2026-12-12. Do not load it unless PRODUCTION is exactly
 * "true" and NEXT_PUBLIC_ANALYTICS_ENABLED is exactly "true".
 *
 * The live site's Meta Pixel stays inside this container. Do not add a second
 * Meta Pixel, a direct GA4 gtag.js snippet, or a Clarity script in the app.
 * NEXT_PUBLIC_GTM_STAGING_CONTAINER_ID is reserved for a future isolated test
 * container. The loader ignores it so staging cannot borrow GTM-MJ9B24QZ.
 *
 * Production GA4 measurement ID G-KX1PPS0SP0 is managed inside this container
 * on the Initialization - All Pages trigger. The container is unpublished.
 * Google Ads and GA4 are linked, with auto-tagging on. Search Console ownership
 * is verified.
 *
 * Also managed only inside this container, never as a Next.js script:
 * OpenAI measurement pixel DBK2xouT9xztehK3DBDZvg, and Microsoft Clarity
 * project zs4z26b653 with strict masking, fired by the custom trigger
 * clarity_ready. Meta is pending account ownership and verification.
 * Do not load googletagmanager.com/gtag/js, clarity.ms, or a Meta snippet here.
 */
export const PRODUCTION_GTM_CONTAINER_ID = 'GTM-MJ9B24QZ';

/** Record only. Never pass this to a script src. GA4 loads from GTM, or not at all. */
export const PRODUCTION_GA4_MEASUREMENT_ID = 'G-KX1PPS0SP0';

/** Record only. The pixel tag lives in GTM. */
export const OPENAI_MEASUREMENT_PIXEL_ID = 'DBK2xouT9xztehK3DBDZvg';

/** Record only. Clarity loads from GTM after clarity_ready, with strict masking. */
export const CLARITY_PROJECT_ID = 'zs4z26b653';

export const CLARITY_MASKING = 'strict' as const;

export const CLARITY_READY_EVENT = 'clarity_ready';

/** Meta is not installed. Ownership and verification are still open. */
export const META_INTEGRATION_STATUS = 'pending_account_ownership_and_verification' as const;

export const GTM_CONTAINER_ID_PATTERN = /^GTM-[A-Z0-9]+$/;

/** Production tags. The staging loader must refuse every one of these. */
export const PRODUCTION_TAG_IDS = [
  PRODUCTION_GTM_CONTAINER_ID,
  PRODUCTION_GA4_MEASUREMENT_ID,
  OPENAI_MEASUREMENT_PIXEL_ID,
  CLARITY_PROJECT_ID,
] as const;

export function isProductionTagId(value: string | undefined): boolean {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return PRODUCTION_TAG_IDS.some((id) => id.toLowerCase() === normalized);
}
