import { readPricingChoice } from '@/lib/pricing-session';
import { bookHref, type PricingChoice } from '@/lib/pricing-search';

export const checkedZipKey = 'bam-checked-zip';

export function readCheckedZip(): string | null {
  try {
    const zip = sessionStorage.getItem(checkedZipKey);
    return zip && /^\d{5}$/.test(zip) ? zip : null;
  } catch {
    return null;
  }
}

export function writeCheckedZip(zip: string | null): void {
  if (!zip) {
    sessionStorage.removeItem(checkedZipKey);
  } else {
    sessionStorage.setItem(checkedZipKey, zip);
  }
  window.dispatchEvent(new Event('bam-zip-checked'));
}

export function homepageBookHref(serviceSlug?: string | null, choice?: PricingChoice | null): string {
  const saved = choice === undefined ? readPricingChoice() : choice;
  const zip = readCheckedZip();
  const params = new URLSearchParams();
  if (serviceSlug) params.set('service', serviceSlug);
  if (saved) {
    params.set('size', saved.sizeId);
    if (saved.year) params.set('year', String(saved.year));
    if (saved.make) params.set('make', saved.make);
    if (saved.model) params.set('model', saved.model);
  }
  if (zip) params.set('zip', zip);
  const query = params.toString();
  return query ? `/book?${query}` : '/book';
}

export function serviceBookHref(serviceSlug: string, choice: PricingChoice | null): string {
  const href = bookHref(serviceSlug, choice);
  const zip = typeof sessionStorage === 'undefined' ? null : readCheckedZip();
  if (!zip) return href;
  return `${href}&zip=${zip}`;
}
