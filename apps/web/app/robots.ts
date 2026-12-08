import type { MetadataRoute } from 'next';
import { isProduction, robotsPolicy, siteUrl } from '@/lib/env';

export default function robots(): MetadataRoute.Robots {
  const policy = robotsPolicy(isProduction());
  if (!policy.index) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: policy.disallow }],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
