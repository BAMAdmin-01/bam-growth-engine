import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CLARITY_MASKING,
  CLARITY_PROJECT_ID,
  CLARITY_READY_EVENT,
  META_INTEGRATION_STATUS,
  OPENAI_MEASUREMENT_PIXEL_ID,
  PRODUCTION_GA4_MEASUREMENT_ID,
  PRODUCTION_GTM_CONTAINER_ID,
} from '@bam/integrations';
import {
  applyClarityRoute,
  clarityMayEmit,
  createClaritySession,
  isClarityEligiblePath,
} from './clarity';

const granted = {
  production: true,
  analyticsEnabled: true,
  gtmActive: true,
  analyticsStorage: 'granted' as const,
};

describe('Clarity route gate', () => {
  it('allows public marketing pages and blocks booking, payment, and admin routes', () => {
    for (const path of [
      '/',
      '/services',
      '/services/full',
      '/faq',
      '/about',
      '/service-areas',
      '/contact',
    ]) {
      expect(isClarityEligiblePath(path)).toBe(true);
    }
    for (const path of [
      '/book',
      '/book/confirmed',
      '/book?resume=abc',
      '/checkout',
      '/checkout/pay',
      '/admin',
      '/admin/jobs',
      '/account',
      '/account/profile',
      '/api/bookings',
      '/?resume=abc',
    ]) {
      expect(isClarityEligiblePath(path)).toBe(false);
    }
  });

  it('never emits clarity_ready on staging, without consent, or on a booking route', () => {
    const blocked = [
      { ...granted, production: false, path: '/' },
      { ...granted, analyticsEnabled: false, path: '/' },
      { ...granted, gtmActive: false, path: '/' },
      { ...granted, analyticsStorage: 'denied' as const, path: '/' },
      { ...granted, path: '/book' },
      { ...granted, path: '/book?resume=abc' },
    ];
    for (const input of blocked) {
      expect(clarityMayEmit(input)).toBe(false);
      const session = createClaritySession();
      const pushed: Array<{ event: string }> = [];
      const result = applyClarityRoute({
        ...input,
        session,
        push: (event) => pushed.push(event),
        stop: () => undefined,
        hardNavigate: () => undefined,
      });
      expect(result.emitted).toBe(false);
      expect(pushed).toEqual([]);
      expect(session.activated).toBe(false);
    }
  });

  it('emits clarity_ready once on a public page when production consent is granted', () => {
    const session = createClaritySession();
    const pushed: Array<{ event: string }> = [];
    const first = applyClarityRoute({
      ...granted,
      path: '/',
      session,
      push: (event) => pushed.push(event),
      stop: () => undefined,
      hardNavigate: () => undefined,
    });
    const second = applyClarityRoute({
      ...granted,
      path: '/',
      session,
      push: (event) => pushed.push(event),
      stop: () => undefined,
      hardNavigate: () => undefined,
    });
    expect(first).toEqual({ emitted: true, stopped: false, hardNavigate: false });
    expect(second.emitted).toBe(false);
    expect(pushed).toEqual([{ event: 'clarity_ready' }]);
    expect(session.activated).toBe(true);
  });

  it('stops Clarity and reloads when a recorded public page moves into booking', () => {
    const session = createClaritySession();
    applyClarityRoute({
      ...granted,
      path: '/',
      session,
      push: () => undefined,
      stop: () => undefined,
      hardNavigate: () => undefined,
    });
    const stops: string[] = [];
    const reloads: string[] = [];
    const result = applyClarityRoute({
      ...granted,
      path: '/book',
      session,
      push: () => {
        throw new Error('should not emit on /book');
      },
      stop: () => stops.push('stop'),
      hardNavigate: (url) => reloads.push(url),
    });
    expect(result).toEqual({ emitted: false, stopped: true, hardNavigate: true });
    expect(stops).toEqual(['stop']);
    expect(reloads).toEqual(['/book']);
    expect(session.activated).toBe(false);
  });

  it('leaves staging navigation on /book as a normal client transition', () => {
    const session = createClaritySession();
    const reloads: string[] = [];
    applyClarityRoute({
      production: false,
      analyticsEnabled: false,
      gtmActive: false,
      analyticsStorage: 'denied',
      path: '/',
      session,
      push: () => undefined,
      stop: () => undefined,
      hardNavigate: (url) => reloads.push(url),
    });
    applyClarityRoute({
      production: false,
      analyticsEnabled: false,
      gtmActive: false,
      analyticsStorage: 'denied',
      path: '/book',
      session,
      push: () => undefined,
      stop: () => {
        throw new Error('staging should not stop Clarity');
      },
      hardNavigate: (url) => reloads.push(url),
    });
    expect(reloads).toEqual([]);
    expect(session.activated).toBe(false);
  });

  it('records the GTM-managed ids and does not mount them from Next.js', () => {
    expect(PRODUCTION_GTM_CONTAINER_ID).toBe('GTM-MJ9B24QZ');
    expect(PRODUCTION_GA4_MEASUREMENT_ID).toBe('G-KX1PPS0SP0');
    expect(OPENAI_MEASUREMENT_PIXEL_ID).toBe('DBK2xouT9xztehK3DBDZvg');
    expect(CLARITY_PROJECT_ID).toBe('zs4z26b653');
    expect(CLARITY_MASKING).toBe('strict');
    expect(CLARITY_READY_EVENT).toBe('clarity_ready');
    expect(META_INTEGRATION_STATUS).toBe('pending_account_ownership_and_verification');
    const root = path.join(import.meta.dirname, '../../..');
    const files = [
      'apps/web/app/layout.tsx',
      'apps/web/components/GoogleTagManager.tsx',
      'apps/web/components/ClarityRouteGuard.tsx',
      'apps/web/components/Analytics.tsx',
      'apps/web/lib/gtm.ts',
      'apps/web/lib/clarity.ts',
    ];
    for (const file of files) {
      const text = readFileSync(path.join(root, file), 'utf8');
      expect(text).not.toContain('googletagmanager.com/gtag/js');
      expect(text).not.toContain('clarity.ms');
      expect(text).not.toContain('facebook.net');
      expect(text).not.toContain(OPENAI_MEASUREMENT_PIXEL_ID);
      expect(text).not.toContain(CLARITY_PROJECT_ID);
      expect(text).not.toContain(PRODUCTION_GA4_MEASUREMENT_ID);
    }
  });
});
