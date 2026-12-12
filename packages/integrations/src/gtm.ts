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
 * is verified. This app must not load googletagmanager.com/gtag/js or that ID.
 */
export const PRODUCTION_GTM_CONTAINER_ID = 'GTM-MJ9B24QZ';

/** Record only. Never pass this to a script src. GA4 loads from GTM, or not at all. */
export const PRODUCTION_GA4_MEASUREMENT_ID = 'G-KX1PPS0SP0';

export const GTM_CONTAINER_ID_PATTERN = /^GTM-[A-Z0-9]+$/;
