import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { business, servedCityNames } from '@bam/db/catalog';

vi.mock('next/image', () => ({
  default: (props: { alt?: string; src?: string }) =>
    createElement('img', {
      alt: props.alt ?? '',
      src: typeof props.src === 'string' ? props.src : '',
    }),
}));

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('notFound');
  },
}));

const productionHost = 'https://www.bamdetailingllc.com';
const stagingHost = 'https://bam-staging.vercel.app';
const saved = {
  production: process.env.PRODUCTION,
  site: process.env.NEXT_PUBLIC_SITE_URL,
};

afterEach(() => {
  if (saved.production === undefined) delete process.env.PRODUCTION;
  else process.env.PRODUCTION = saved.production;
  if (saved.site === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
  else process.env.NEXT_PUBLIC_SITE_URL = saved.site;
});

function useEnv(production: boolean, site: string) {
  process.env.PRODUCTION = production ? 'true' : 'false';
  process.env.NEXT_PUBLIC_SITE_URL = site;
}

function headingLevels(html: string): number[] {
  return [...html.matchAll(/<h([1-6])\b/gi)].map((match) => Number(match[1]));
}

function assertHeadingOrder(html: string, label: string) {
  const levels = headingLevels(html);
  const h1 = levels.filter((level) => level === 1);
  expect(h1, label).toHaveLength(1);
  let previous = 0;
  for (const level of levels) {
    expect(level, label).toBeLessThanOrEqual(previous + 1);
    previous = level;
  }
}

function assertAlts(html: string, label: string) {
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
  expect(images.length, label).toBeGreaterThan(0);
  for (const tag of images) {
    const alt = /(?:^|\s)alt="([^"]*)"/i.exec(tag);
    expect(alt, `${label} ${tag}`).not.toBeNull();
    expect(alt?.[1].trim().length, label).toBeGreaterThan(0);
  }
}

describe('automated technical SEO validation', () => {
  it('renders unique titles, descriptions, one h1, and alt text on public routes', async () => {
    useEnv(false, stagingHost);
    const { publicPaths } = await import('@/content/paths');
    const { metadata: homeMeta, default: HomePage } = await import('@/app/(marketing)/page');
    const { generateMetadata } = await import('@/app/(marketing)/[...slug]/page');
    const { PageView } = await import('@/components/PageView');
    const marketing = publicPaths.filter((page) => !page.noindex);
    const titles: string[] = [];
    const descriptions: string[] = [];

    for (const page of marketing) {
      if (page.path === '/') {
        expect(homeMeta.title).toBe(page.title);
        expect(homeMeta.description).toBe(page.description);
        titles.push(String(homeMeta.title));
        descriptions.push(String(homeMeta.description));
        const html = renderToStaticMarkup(createElement(HomePage) as ReactElement);
        assertHeadingOrder(html, page.path);
        assertAlts(html, page.path);
        expect(html).not.toMatch(/2635|Calgary|Hays/);
        continue;
      }
      const meta = await generateMetadata({
        params: Promise.resolve({ slug: page.path.slice(1).split('/') }),
      });
      expect(meta.title, page.path).toBe(page.title);
      expect(meta.description, page.path).toBe(page.description);
      titles.push(String(meta.title));
      descriptions.push(String(meta.description));
      const html = renderToStaticMarkup(createElement(PageView, { path: page.path }));
      assertHeadingOrder(html, page.path);
      if (html.includes('<img')) assertAlts(html, page.path);
      expect(html).not.toMatch(/2635|Calgary|Hays/);
    }

    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    expect(titles.every((title) => title.trim().length > 0)).toBe(true);
    expect(descriptions.every((description) => description.trim().length > 0)).toBe(true);
  });

  it('uses one self-referencing canonical on the production host only when production is on', async () => {
    const { publicPaths } = await import('@/content/paths');
    const { rootMetadata } = await import('@/lib/site-metadata');
    const { metadata: homeMeta } = await import('@/app/(marketing)/page');
    const { generateMetadata } = await import('@/app/(marketing)/[...slug]/page');
    const marketing = publicPaths.filter((page) => !page.noindex);

    useEnv(true, productionHost);
    const productionBase = rootMetadata().metadataBase;
    if (!(productionBase instanceof URL)) throw new Error('metadataBase');
    expect(productionBase.origin).toBe('https://www.bamdetailingllc.com');
    for (const page of marketing) {
      const canonical =
        page.path === '/'
          ? homeMeta.alternates?.canonical
          : (
              await generateMetadata({
                params: Promise.resolve({ slug: page.path.slice(1).split('/') }),
              })
            ).alternates?.canonical;
      expect(canonical).toBe(page.path);
      if (typeof canonical !== 'string') throw new Error(page.path);
      const absolute = new URL(canonical, productionBase);
      expect(absolute.origin).toBe('https://www.bamdetailingllc.com');
      expect(absolute.pathname).toBe(page.path);
    }

    useEnv(false, stagingHost);
    const stagingBase = rootMetadata().metadataBase;
    if (!(stagingBase instanceof URL)) throw new Error('metadataBase');
    expect(stagingBase.origin).toBe('https://bam-staging.vercel.app');
    if (typeof homeMeta.alternates?.canonical !== 'string') throw new Error('home canonical');
    const homeCanonical = new URL(homeMeta.alternates.canonical, stagingBase);
    expect(homeCanonical.origin).not.toBe('https://www.bamdetailingllc.com');
    const robots = rootMetadata().robots;
    expect(robots).toMatchObject({ index: false, follow: false });
  });

  it('builds a sitemap of public routes and keeps private routes out', async () => {
    const { publicPaths } = await import('@/content/paths');
    const { default: sitemap } = await import('@/app/sitemap');
    useEnv(true, productionHost);
    const entries = sitemap();
    const locs = entries.map((entry) => entry.url);
    const marketing = publicPaths.filter((page) => !page.noindex);
    expect(locs).toHaveLength(marketing.length);
    for (const page of marketing) {
      const loc = locs.find((url) => new URL(url).pathname === page.path);
      expect(loc, page.path).toBeTruthy();
      expect(new URL(loc ?? '').origin).toBe('https://www.bamdetailingllc.com');
    }
    for (const blocked of ['/admin', '/api', '/book', '/my-booking']) {
      expect(
        locs.some(
          (url) =>
            new URL(url).pathname === blocked || new URL(url).pathname.startsWith(`${blocked}/`),
        ),
      ).toBe(false);
    }
    for (const hidden of publicPaths.filter((page) => page.noindex)) {
      expect(locs.some((url) => new URL(url).pathname === hidden.path)).toBe(false);
    }
  });

  it('toggles robots.txt for staging and production', async () => {
    const { default: robots } = await import('@/app/robots');
    const agents = ['*', 'OAI-SearchBot', 'OAI-AdsBot', 'GPTBot'];

    useEnv(false, stagingHost);
    const staging = robots();
    const stagingRules = Array.isArray(staging.rules) ? staging.rules : [staging.rules];
    expect(stagingRules.map((rule) => rule.userAgent)).toEqual(agents);
    for (const rule of stagingRules) {
      expect(rule.disallow).toBe('/');
    }
    expect(staging.sitemap).toBeUndefined();

    useEnv(true, productionHost);
    const live = robots();
    const liveRules = Array.isArray(live.rules) ? live.rules : [live.rules];
    expect(liveRules.map((rule) => rule.userAgent)).toEqual(agents);
    for (const rule of liveRules) {
      expect(rule.allow).toBe('/');
      const blocked = Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow];
      expect(blocked).toEqual(expect.arrayContaining(['/admin', '/api', '/book', '/my-booking']));
    }
    expect(live.sitemap).toBe(`${productionHost}/sitemap.xml`);
  });

  it('renders AutoDetailing JSON-LD from catalog facts only', async () => {
    useEnv(false, stagingHost);
    const { localBusiness } = await import('@/lib/schema');
    const { default: HomePage } = await import('@/app/(marketing)/page');
    const data = localBusiness();
    const address = data.address as Record<string, unknown>;
    const hours = data.openingHoursSpecification as Array<Record<string, unknown>>;
    expect(data['@context']).toBe('https://schema.org');
    expect(data['@type']).toEqual(expect.arrayContaining(['AutoDetailing', 'LocalBusiness']));
    expect(data.name).toBe(business.legalName);
    expect(data.url).toBe(stagingHost);
    expect(data.telephone).toBe(business.phoneTel);
    expect(address.addressLocality).toBe(business.city);
    expect(address.addressRegion).toBe(business.region);
    expect(address.addressCountry).toBe('US');
    expect(address).not.toHaveProperty('streetAddress');
    const area = data.areaServed as Array<{ name: string }>;
    expect(area.map((city) => city.name.replace(', KY', ''))).toEqual([...servedCityNames]);
    expect(hours).toHaveLength(1);
    expect(hours[0]?.dayOfWeek).toEqual([
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ]);
    expect(hours[0]?.opens).toBe('08:00');
    expect(hours[0]?.closes).toBe('17:00');
    expect(JSON.stringify(hours)).not.toMatch(/Sunday/);
    const encoded = JSON.stringify(data);
    expect(encoded).not.toMatch(/aggregateRating|reviewCount|streetAddress|2635|Calgary|Hays/);
    expect(encoded).toContain(business.carsDetailedLabel);
    expect(String(data.description)).toContain('IDA-certified');
    const html = renderToStaticMarkup(createElement(HomePage));
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    expect(blocks.length).toBeGreaterThan(0);
    const local = blocks
      .map((match) => JSON.parse(match[1] ?? '{}') as { '@type'?: string | string[] })
      .find((block) => JSON.stringify(block['@type']).includes('LocalBusiness'));
    expect(local).toBeTruthy();
    expect(JSON.stringify(local)).not.toMatch(/2635|Calgary|Hays|streetAddress/);
  });

  it('keeps staging noindex and leaves transactional routes noindex in production', async () => {
    const { rootMetadata } = await import('@/lib/site-metadata');
    const { generateMetadata } = await import('@/app/(marketing)/[...slug]/page');
    const { metadata: bookMeta } = await import('@/app/book/layout');
    const { metadata: adminMeta } = await import('@/app/admin/page');
    const { metadata: mineMeta } = await import('@/app/my-booking/layout');
    const { proxy } = await import('@/proxy');

    useEnv(false, stagingHost);
    expect(rootMetadata().robots).toMatchObject({ index: false, follow: false });
    const hidden = await generateMetadata({
      params: Promise.resolve({ slug: ['car-detailing'] }),
    });
    expect(hidden.robots).toMatchObject({ index: false, follow: false });
    const stagingHome = proxy(new NextRequest(`${stagingHost}/`));
    expect(stagingHome.headers.get('x-robots-tag')).toBe('noindex, nofollow');

    useEnv(true, productionHost);
    expect(rootMetadata().robots).toMatchObject({ index: true, follow: true });
    const visible = await generateMetadata({
      params: Promise.resolve({ slug: ['car-detailing'] }),
    });
    expect(visible.robots).toMatchObject({ index: true, follow: true });
    const draft = await generateMetadata({
      params: Promise.resolve({ slug: ['blog', 'spring-pollen-outline'] }),
    });
    expect(draft.robots).toMatchObject({ index: false, follow: false });
    expect(bookMeta.robots).toMatchObject({ index: false, follow: false });
    expect(adminMeta.robots).toMatchObject({ index: false, follow: false });
    expect(mineMeta.robots).toMatchObject({ index: false, follow: false });
    expect(proxy(new NextRequest(`${productionHost}/`)).headers.get('x-robots-tag')).toBeNull();
    expect(proxy(new NextRequest(`${productionHost}/book`)).headers.get('x-robots-tag')).toBe(
      'noindex, nofollow',
    );
    expect(proxy(new NextRequest(`${productionHost}/admin`)).headers.get('x-robots-tag')).toBe(
      'noindex, nofollow',
    );
    expect(proxy(new NextRequest(`${productionHost}/my-booking`)).headers.get('x-robots-tag')).toBe(
      'noindex, nofollow',
    );
  });
});
