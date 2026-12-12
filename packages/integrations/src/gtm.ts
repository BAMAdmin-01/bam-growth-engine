/**
 * BAM-owned production Google Tag Manager container.
 * Bailey created it on 2026-12-12. Do not load it unless PRODUCTION is exactly
 * "true" and NEXT_PUBLIC_ANALYTICS_ENABLED is exactly "true".
 *
 * The live site's Meta Pixel stays inside this container. Do not add a second
 * Meta Pixel, a direct GA4 gtag.js snippet, or a Clarity script in the app.
 * NEXT_PUBLIC_GTM_STAGING_CONTAINER_ID is reserved for a future isolated test
 * container. The loader ignores it so staging cannot borrow GTM-MJ9B24QZ.
 */
export const PRODUCTION_GTM_CONTAINER_ID = 'GTM-MJ9B24QZ';

export const GTM_CONTAINER_ID_PATTERN = /^GTM-[A-Z0-9]+$/;
