import { business, cityPages } from '@bam/db/catalog';
import { siteUrl } from './env';

export function localBusiness(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoDetailing',
    name: business.legalName,
    telephone: business.phoneTel,
    email: business.email,
    url: siteUrl(),
    image: `${siteUrl()}/brand/logo.webp`,
    logo: `${siteUrl()}/brand/logo.webp`,
    sameAs: [business.facebook, business.instagram],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '17:00',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.city,
      addressRegion: business.region,
      addressCountry: 'US',
    },
    areaServed: [
      { '@type': 'City', name: 'Lexington' },
      ...cityPages.map((city) => ({ '@type': 'City', name: `${city.name}, KY` })),
    ],
    description:
      'BAM Mobile Detailing LLC is an insured mobile detailing company in Lexington, Kentucky. Technicians are IDA-certified and trained in-house. 500+ cars detailed.',
  };
}

export function serviceSchema(
  name: string,
  description: string,
  path: string,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    url: `${siteUrl()}${path}`,
    provider: { '@type': 'AutoDetailing', name: business.legalName, telephone: business.phoneTel },
    areaServed: { '@type': 'City', name: 'Lexington' },
  };
}

export function faqSchema(
  items: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function breadcrumb(path: string, title: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl() },
      { '@type': 'ListItem', position: 2, name: title, item: `${siteUrl()}${path}` },
    ],
  };
}
