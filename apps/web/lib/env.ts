export function isProduction(): boolean {
  return process.env.PRODUCTION === 'true';
}

export function siteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');
  return configured || 'http://localhost:3000';
}

export function allowPlaceholderCheckout(): boolean {
  return !isProduction() && process.env.BOOKING_ALLOW_PLACEHOLDER_CHECKOUT !== 'false';
}

export function robotsPolicy(production: boolean): {
  index: boolean;
  disallow: string[];
} {
  if (!production) return { index: false, disallow: ['/'] };
  return { index: true, disallow: ['/book', '/api/', '/admin', '/my-booking'] };
}

export function ownHosts(): string[] {
  const hosts = ['localhost', 'bamdetailingllc.com', 'www.bamdetailingllc.com'];
  try {
    hosts.push(new URL(siteUrl()).host);
  } catch {
    // Ignore a malformed site URL and keep the known hosts.
  }
  return hosts;
}
