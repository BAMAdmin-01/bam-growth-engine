import type { MetadataRoute } from 'next';
import { isProduction, robotsPolicy, siteUrl } from '@/lib/env';

const openAiBots = ['OAI-SearchBot', 'OAI-AdsBot', 'GPTBot'];

export default function robots(): MetadataRoute.Robots {
  const policy = robotsPolicy(isProduction());
  if (!policy.index) {
    return {
      rules: [
        { userAgent: '*', disallow: '/' },
        ...openAiBots.map((userAgent) => ({ userAgent, disallow: '/' })),
      ],
    };
  }
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: policy.disallow },
      ...openAiBots.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: policy.disallow,
      })),
    ],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
