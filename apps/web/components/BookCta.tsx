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
}: {
  label: string;
  sectionId: string;
  className?: string;
}) {
  const [href, setHref] = useState('/book');
  useEffect(() => {
    const refresh = () => setHref(homepageBookHref());
    refresh();
    window.addEventListener('bam-zip-checked', refresh);
    return () => window.removeEventListener('bam-zip-checked', refresh);
  }, []);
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
