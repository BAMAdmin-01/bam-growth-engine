import { gtmBootstrapScript, gtmNoscriptSrc, resolveGtm } from '@/lib/gtm';

/**
 * Renders nothing unless PRODUCTION and analytics are both exactly "true"
 * and the container id is valid. Mount this once, from the root layout.
 * Meta Pixel, GA4, and Clarity are not loaded here. They belong inside GTM.
 */
export function GoogleTagManager() {
  const decision = resolveGtm({
    production: process.env.PRODUCTION,
    analyticsEnabled: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED,
    containerId: process.env.NEXT_PUBLIC_GTM_CONTAINER_ID,
    stagingContainerId: process.env.NEXT_PUBLIC_GTM_STAGING_CONTAINER_ID,
  });
  if (!decision.load) return null;
  const { containerId } = decision;
  return (
    <>
      <script
        data-bam-gtm={containerId}
        dangerouslySetInnerHTML={{ __html: gtmBootstrapScript(containerId) }}
      />
      <noscript>
        <iframe
          data-bam-gtm-noscript={containerId}
          title="Google Tag Manager"
          src={gtmNoscriptSrc(containerId)}
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        />
      </noscript>
    </>
  );
}
