'use client';

import { useEffect, useState } from 'react';
import { AppLink } from '@/components/AppLink';
import { homepageBookHref } from '@/lib/booking-href';
import type { CtaType } from '@/lib/cta-analytics';

import { primaryCtaClass } from '@/lib/cta-styles';

export function BookCta({
  label,
  sectionId,
  className = '',
  serviceSlug,
}: {
  label: string;
  sectionId: string;
  className?: string;
  serviceSlug?: string;
}) {
  const fallback = serviceSlug ? `/book?service=${serviceSlug}` : '/book';
  const [href, setHref] = useState(fallback);
  useEffect(() => {
    const refresh = () => setHref(homepageBookHref(serviceSlug));
    refresh();
    window.addEventListener('bam-zip-checked', refresh);
    return () => window.removeEventListener('bam-zip-checked', refresh);
  }, [serviceSlug]);
  return (
    <AppLink
      href={href}
      data-bam-client-nav="1"
      data-cta="book"
      data-cta-track="1"
      data-cta-section={sectionId}
      data-cta-text={label}
      data-cta-type={'primary' satisfies CtaType}
      data-cta-destination={href}
      className={`${primaryCtaClass} ${className}`}
    >
      {label}
    </AppLink>
  );
}
