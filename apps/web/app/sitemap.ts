import type { MetadataRoute } from 'next';
import { publicPaths } from '@/content/paths';
import { siteUrl } from '@/lib/env';

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths
    .filter((page) => !page.noindex)
    .map((page) => ({
      url: `${siteUrl()}${page.path === '/' ? '' : page.path}`,
      lastModified: '2026-12-08',
    }));
}
