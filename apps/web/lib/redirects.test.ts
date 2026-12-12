import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { LEGACY_PATHS, nextRedirects, resolveRedirect } from './redirects';
import { robotsPolicy } from './env';
import { publicPaths } from '../content/paths';

describe('redirects and indexing', () => {
  it('keeps the nine current URLs and sends the book subdomain to /book', () => {
    for (const legacy of LEGACY_PATHS) {
      expect(publicPaths.some((page) => page.path === legacy)).toBe(true);
    }
    expect(resolveRedirect({ host: 'book.bamdetailingllc.com', pathname: '/anything' })).toEqual({
      destination: 'https://www.bamdetailingllc.com/book',
      permanent: true,
    });
    expect(
      resolveRedirect({
        host: 'book.bamdetailingllc.com',
        pathname: '/',
      })?.destination.endsWith('/book'),
    ).toBe(true);
    expect(
      resolveRedirect({ host: 'bamdetailingllc.com', pathname: '/reviews' })?.destination,
    ).toBe('https://www.bamdetailingllc.com/reviews');
    expect(
      resolveRedirect({ host: 'localhost:3000', pathname: '/Car-Detailing' })?.destination,
    ).toBe('/car-detailing');
    expect(resolveRedirect({ host: 'localhost:3000', pathname: '/memberships' })?.destination).toBe(
      '/maintenance-detailing',
    );
    expect(resolveRedirect({ host: 'bam-preview.vercel.app', pathname: '/' })).toBeNull();
    const config = nextRedirects();
    expect(config.some((rule) => rule.has?.[0]?.value === 'book.bamdetailingllc.com')).toBe(true);
  });

  it('hides the whole site from search engines unless PRODUCTION is true', () => {
    expect(robotsPolicy(false).disallow).toEqual(['/']);
    expect(robotsPolicy(false).index).toBe(false);
    expect(robotsPolicy(true).index).toBe(true);
    expect(robotsPolicy(true).disallow).toContain('/book');
    expect(robotsPolicy(true).disallow).toContain('/admin');
    expect(robotsPolicy(true).disallow).toContain('/api');
    const robots = readFileSync(path.join(import.meta.dirname, '../app/robots.ts'), 'utf8');
    expect(robots).toContain('GPTBot');
    expect(robots).toContain('OAI-SearchBot');
    expect(robots).toContain("disallow: '/'");
  });

  it('documents flags as off and does not include live Stripe keys', () => {
    const example = readFileSync(path.join(import.meta.dirname, '../../../.env.example'), 'utf8');
    expect(example).toContain('PRODUCTION=false');
    expect(example).toContain('URABLE_WRITE_ENABLED=false');
    expect(example).toContain('GHL_WRITE_ENABLED=false');
    expect(example).toContain('QBO_WRITE_ENABLED=false');
    expect(example).toContain('GOOGLE_ADS_UPLOAD_ENABLED=false');
    expect(example).toContain('META_CAPI_ENABLED=false');
    expect(example).toContain('GA4_MP_ENABLED=false');
    expect(example).not.toContain('sk_live_');
    expect(example).not.toContain('pk_live_');
  });
});
