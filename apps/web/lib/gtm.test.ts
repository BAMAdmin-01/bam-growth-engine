import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createElement, Fragment } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { GoogleTagManager } from '@/components/GoogleTagManager';
import {
  PRODUCTION_GA4_MEASUREMENT_ID,
  PRODUCTION_GTM_CONTAINER_ID,
  readFlags,
} from '@bam/integrations';
import {
  appendGtmMarkupOnce,
  gtmConsentBootstrap,
  gtmConsentDefault,
  keepFirstGtmScript,
  pushMarketingToDataLayer,
  resetGtmEventDedup,
  resolveGtm,
  updateConsent,
} from './gtm';

const saved = {
  production: process.env.PRODUCTION,
  analytics: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED,
  container: process.env.NEXT_PUBLIC_GTM_CONTAINER_ID,
  staging: process.env.NEXT_PUBLIC_GTM_STAGING_CONTAINER_ID,
  stagingFlag: process.env.NEXT_PUBLIC_STAGING_ANALYTICS_ENABLED,
  stagingGa4: process.env.NEXT_PUBLIC_GA4_STAGING_MEASUREMENT_ID,
};

afterEach(() => {
  restore('PRODUCTION', saved.production);
  restore('NEXT_PUBLIC_ANALYTICS_ENABLED', saved.analytics);
  restore('NEXT_PUBLIC_GTM_CONTAINER_ID', saved.container);
  restore('NEXT_PUBLIC_GTM_STAGING_CONTAINER_ID', saved.staging);
  restore('NEXT_PUBLIC_STAGING_ANALYTICS_ENABLED', saved.stagingFlag);
  restore('NEXT_PUBLIC_GA4_STAGING_MEASUREMENT_ID', saved.stagingGa4);
  resetGtmEventDedup();
});

function restore(key: string, value: string | undefined) {
  if (value === undefined) delete process.env[key];
  else process.env[key] = value;
}

function renderGtm(): string {
  return renderToStaticMarkup(createElement(GoogleTagManager));
}

describe('Google Tag Manager gate', () => {
  it('documents the company production container and rejects bad ids', () => {
    expect(PRODUCTION_GTM_CONTAINER_ID).toBe('GTM-MJ9B24QZ');
    expect(
      resolveGtm({ production: 'true', analyticsEnabled: 'true', containerId: 'GTM-MJ9B24QZ' }),
    ).toEqual({
      load: true,
      containerId: 'GTM-MJ9B24QZ',
      environment: 'production',
    });
    for (const containerId of ['gtm-mj9b24qz', 'GTM-', 'UA-123', '']) {
      expect(resolveGtm({ production: 'true', analyticsEnabled: 'true', containerId }).load).toBe(
        false,
      );
    }
  });

  it('never emits the production container on staging, even when the id is set', () => {
    process.env.PRODUCTION = 'false';
    process.env.NEXT_PUBLIC_ANALYTICS_ENABLED = 'true';
    process.env.NEXT_PUBLIC_GTM_CONTAINER_ID = 'GTM-MJ9B24QZ';
    process.env.NEXT_PUBLIC_GTM_STAGING_CONTAINER_ID = 'GTM-STAGING1';
    const html = renderGtm();
    expect(html).toBe('');
    expect(html).not.toContain('GTM-MJ9B24QZ');
    expect(html).not.toContain('googletagmanager.com');
    expect(html).not.toContain(PRODUCTION_GA4_MEASUREMENT_ID);
    expect(html).not.toContain('googletagmanager.com/gtag/js');
    expect(html).not.toContain('<noscript>');
    expect(html).not.toContain('GTM-STAGING1');
  });

  it('loads a staging container only when the staging flag is on and the id is not a production tag', () => {
    expect(
      resolveGtm({
        production: 'false',
        analyticsEnabled: 'false',
        containerId: 'GTM-MJ9B24QZ',
        stagingAnalyticsEnabled: 'false',
        stagingContainerId: 'GTM-STAGING1',
      }).load,
    ).toBe(false);
    const warned: string[] = [];
    const original = console.warn;
    console.warn = (message?: unknown) => {
      warned.push(String(message));
    };
    try {
      for (const stagingContainerId of [
        'GTM-MJ9B24QZ',
        'G-KX1PPS0SP0',
        'DBK2xouT9xztehK3DBDZvg',
        'zs4z26b653',
      ]) {
        expect(
          resolveGtm({
            production: 'false',
            analyticsEnabled: 'false',
            containerId: undefined,
            stagingAnalyticsEnabled: 'true',
            stagingContainerId,
          }),
        ).toEqual({ load: false, reason: 'production_id_in_staging' });
      }
      expect(
        resolveGtm({
          production: 'false',
          analyticsEnabled: 'false',
          containerId: undefined,
          stagingAnalyticsEnabled: 'true',
          stagingContainerId: 'GTM-STAGING1',
          stagingGa4MeasurementId: 'G-KX1PPS0SP0',
        }),
      ).toEqual({ load: false, reason: 'production_id_in_staging' });
    } finally {
      console.warn = original;
    }
    expect(warned.length).toBeGreaterThan(0);
    expect(
      resolveGtm({
        production: 'false',
        analyticsEnabled: 'true',
        containerId: 'GTM-MJ9B24QZ',
        stagingAnalyticsEnabled: 'true',
        stagingContainerId: 'GTM-STAGING1',
      }),
    ).toEqual({ load: true, containerId: 'GTM-STAGING1', environment: 'staging' });
    expect(
      resolveGtm({
        production: 'true',
        analyticsEnabled: 'true',
        containerId: 'GTM-MJ9B24QZ',
        stagingAnalyticsEnabled: 'true',
        stagingContainerId: 'GTM-STAGING1',
      }),
    ).toEqual({ load: true, containerId: 'GTM-MJ9B24QZ', environment: 'production' });
    process.env.PRODUCTION = 'false';
    process.env.NEXT_PUBLIC_STAGING_ANALYTICS_ENABLED = 'true';
    process.env.NEXT_PUBLIC_GTM_STAGING_CONTAINER_ID = 'GTM-STAGING1';
    const stagingHtml = renderGtm();
    expect(stagingHtml).toContain('GTM-STAGING1');
    expect(stagingHtml).not.toContain('GTM-MJ9B24QZ');
    expect(stagingHtml).not.toContain('clarity.ms');
    expect(stagingHtml).not.toContain('googletagmanager.com/gtag/js');
    expect(
      readFlags({
        NODE_ENV: 'test',
        NEXT_PUBLIC_STAGING_ANALYTICS_ENABLED: 'true',
      } as unknown as NodeJS.ProcessEnv),
    ).toMatchObject({
      ghlWriteEnabled: false,
      urableWriteEnabled: false,
      googleAdsUploadEnabled: false,
      metaCapiEnabled: false,
      ga4MpEnabled: false,
    });
    process.env.PRODUCTION = 'true';
    process.env.NEXT_PUBLIC_ANALYTICS_ENABLED = 'false';
    process.env.NEXT_PUBLIC_STAGING_ANALYTICS_ENABLED = 'true';
    process.env.NEXT_PUBLIC_GTM_STAGING_CONTAINER_ID = 'GTM-STAGING1';
    expect(renderGtm()).not.toContain('GTM-STAGING1');
  });

  it('loads consent defaults before one GTM script when both gates are on', () => {
    process.env.PRODUCTION = 'true';
    process.env.NEXT_PUBLIC_ANALYTICS_ENABLED = 'true';
    process.env.NEXT_PUBLIC_GTM_CONTAINER_ID = 'GTM-MJ9B24QZ';
    const once = renderGtm();
    const mounted = appendGtmMarkupOnce(
      appendGtmMarkupOnce('', once, 'GTM-MJ9B24QZ'),
      renderGtm(),
      'GTM-MJ9B24QZ',
    );
    const kept = keepFirstGtmScript([
      { containerId: 'GTM-MJ9B24QZ', html: once },
      { containerId: 'GTM-MJ9B24QZ', html: renderGtm() },
    ]);
    expect(kept).toHaveLength(1);
    expect(mounted.match(/data-bam-gtm=/g)).toHaveLength(1);
    expect(once.match(/data-bam-gtm=/g)).toHaveLength(1);
    expect(once).toContain('data-bam-gtm="GTM-MJ9B24QZ"');
    expect(once).toContain('googletagmanager.com/gtm.js?id=');
    expect(once).toContain(",'GTM-MJ9B24QZ');");
    expect(once).toContain('googletagmanager.com/ns.html?id=GTM-MJ9B24QZ');
    expect(once.indexOf("gtag('consent','default'")).toBeLessThan(once.indexOf('gtm.js'));
    expect(once.indexOf('analytics_storage')).toBeLessThan(once.indexOf('gtm.js'));
    expect(gtmConsentBootstrap()).toContain(JSON.stringify(gtmConsentDefault));
    expect(gtmConsentDefault.analytics_storage).toBe('denied');
    expect(gtmConsentDefault.ad_storage).toBe('denied');
    expect(gtmConsentDefault.security_storage).toBe('granted');
    expect(kept[0]?.html.match(/data-bam-gtm=/g)).toHaveLength(1);
    expect(once).not.toContain('facebook.net');
    expect(once).not.toContain('clarity.ms');
    expect(once).not.toContain('gtag/js?id=G-');
    expect(once).not.toContain('googletagmanager.com/gtag/js');
    expect(once).not.toContain(PRODUCTION_GA4_MEASUREMENT_ID);
    expect(PRODUCTION_GA4_MEASUREMENT_ID).toBe('G-KX1PPS0SP0');
    expect(mounted).not.toContain('GTM-STAGING');
  });

  it('pushes sanitized events once and updates consent without leaking private fields', () => {
    const layer: Array<Record<string, string | number | boolean | null> | unknown[]> = [];
    const push = (event: Record<string, string | number | boolean | null>) => {
      layer.push(event);
    };
    const input = {
      name: 'deposit_paid' as const,
      eventId: 'evt-42',
      page: '/book',
      properties: {
        service: 'essentials',
        email: 'person@example.com',
        accessInstructions: 'gate code 12',
        card: '4242424242424242',
      },
    };
    expect(pushMarketingToDataLayer(input, push, false)).toBe(false);
    expect(layer).toHaveLength(0);
    expect(pushMarketingToDataLayer(input, push, true)).toBe(true);
    expect(pushMarketingToDataLayer(input, push, true)).toBe(false);
    expect(layer).toHaveLength(1);
    const encoded = JSON.stringify(layer[0]);
    expect(encoded).toContain('evt-42');
    expect(encoded).toContain('essentials');
    expect(encoded).not.toContain('person@');
    expect(encoded).not.toContain('gate code');
    expect(encoded).not.toContain('4242');
    updateConsent({ analytics_storage: 'granted' }, (command) => layer.push(command));
    expect(layer[1]).toEqual(['consent', 'update', { analytics_storage: 'granted' }]);
  });

  it('does not render a fragment of tags when the container is invalid', () => {
    process.env.PRODUCTION = 'true';
    process.env.NEXT_PUBLIC_ANALYTICS_ENABLED = 'true';
    process.env.NEXT_PUBLIC_GTM_CONTAINER_ID = 'not-a-container';
    expect(
      renderToStaticMarkup(createElement(Fragment, null, createElement(GoogleTagManager))),
    ).toBe('');
  });

  it('keeps the GA4 measurement id inside GTM and out of Next.js', () => {
    const root = path.join(import.meta.dirname, '../../..');
    for (const file of [
      'apps/web/app/layout.tsx',
      'apps/web/components/GoogleTagManager.tsx',
      'apps/web/lib/gtm.ts',
      'apps/web/components/Analytics.tsx',
    ]) {
      const text = readFileSync(path.join(root, file), 'utf8');
      expect(text).not.toContain('googletagmanager.com/gtag/js');
      expect(text).not.toContain(PRODUCTION_GA4_MEASUREMENT_ID);
    }
  });
});
