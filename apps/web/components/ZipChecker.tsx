'use client';

import { useState } from 'react';
import { AppLink } from '@/components/AppLink';
import { ctaClass } from '@/lib/cta-styles';
import { homepageBookHref, writeCheckedZip } from '@/lib/booking-href';
import { checkServiceZip, type ZipCheckResult } from '@/lib/zip-check';
import { fieldClass } from './design';

export function ZipChecker() {
  const [result, setResult] = useState<ZipCheckResult | null>(null);
  const [bookHref, setBookHref] = useState('/book');

  return (
    <form
      className="rounded-3xl border border-[#cfc8b8] bg-white p-4 shadow-[0_12px_28px_rgba(32,32,32,0.08)]"
      onSubmit={(event) => {
        event.preventDefault();
        const zip = String(new FormData(event.currentTarget).get('zip') ?? '');
        const next = checkServiceZip(zip);
        setResult(next);
        if (next.supported) {
          writeCheckedZip(next.zip);
          setBookHref(homepageBookHref());
        } else {
          writeCheckedZip(null);
        }
      }}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="grid flex-1 gap-1 text-sm font-semibold">
          ZIP code
          <input
            id="zip-code"
            name="zip"
            inputMode="numeric"
            autoComplete="postal-code"
            className={fieldClass}
            placeholder="40502"
          />
        </label>
        <button
          className={`${ctaClass('primary')} sm:shrink-0`}
          type="submit"
          data-cta-track="1"
          data-cta-section="service_area"
          data-cta-text="Check My ZIP Code"
          data-cta-type="primary"
          data-cta-destination="#zip-code"
        >
          Check My ZIP Code
        </button>
      </div>
      {result ? (
        <div role="status" className="mt-3 text-sm leading-relaxed text-ink">
          <p>{result.message}</p>
          {result.supported ? (
            <AppLink
              href={bookHref}
              data-bam-client-nav="1"
              data-cta-track="1"
              data-cta-section="service_area"
              data-cta-text="Continue to booking"
              data-cta-type="text_link"
              data-cta-destination={bookHref}
              className="mt-2 inline-block font-semibold text-pine underline"
            >
              Continue to booking
            </AppLink>
          ) : (
            <p className="mt-2">
              <a className="font-semibold text-pine underline" href="tel:+18597101320">
                Call
              </a>
              {' or '}
              <a className="font-semibold text-pine underline" href="sms:+18597101320">
                text (859) 710-1320
              </a>
            </p>
          )}
        </div>
      ) : null}
    </form>
  );
}
