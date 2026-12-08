export const LEGACY_PATHS = [
  '/',
  '/car-detailing',
  '/interior-detailing',
  '/exterior-detailing',
  '/maintenance-detailing',
  '/reviews',
  '/contact-us',
  '/privacy-policy',
  '/terms-of-service',
] as const;

export const CANONICAL_ORIGIN = 'https://www.bamdetailingllc.com';

export function resolveRedirect(input: {
  host: string;
  pathname: string;
}): { destination: string; permanent: true } | null {
  const host = input.host.split(':')[0]?.toLowerCase() ?? '';
  if (host === 'book.bamdetailingllc.com') {
    return { destination: `${CANONICAL_ORIGIN}/book`, permanent: true };
  }
  if (host === 'bamdetailingllc.com') {
    return {
      destination: `${CANONICAL_ORIGIN}${input.pathname === '/' ? '' : input.pathname}`,
      permanent: true,
    };
  }
  if (input.pathname === '/memberships' || input.pathname === '/memberships/') {
    return { destination: '/maintenance-detailing', permanent: true };
  }
  if (input.pathname !== input.pathname.toLowerCase()) {
    return { destination: input.pathname.toLowerCase(), permanent: true };
  }
  return null;
}

export function nextRedirects(): Array<{
  source: string;
  destination: string;
  statusCode: 301;
  has?: Array<{ type: 'host'; value: string }>;
}> {
  return [
    {
      source: '/:path*',
      has: [{ type: 'host', value: 'book.bamdetailingllc.com' }],
      destination: `${CANONICAL_ORIGIN}/book`,
      statusCode: 301,
    },
    {
      source: '/:path*',
      has: [{ type: 'host', value: 'bamdetailingllc.com' }],
      destination: `${CANONICAL_ORIGIN}/:path*`,
      statusCode: 301,
    },
    {
      source: '/memberships',
      destination: '/maintenance-detailing',
      statusCode: 301,
    },
  ];
}
