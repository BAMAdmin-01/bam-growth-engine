'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { business } from '@bam/db/catalog';
import { GoogleRatingLink } from '@/components/Reviews';
import { AppLink } from '@/components/AppLink';
import { pillClass } from '@/components/design';
const links = [
  { href: '/car-detailing', label: 'Full' },
  { href: '/interior-detailing', label: 'Interior' },
  { href: '/exterior-detailing', label: 'Exterior' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/service-areas', label: 'Areas' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/gift-cards', label: 'Gift cards' },
  { href: '/about', label: 'About' },
];

export function SiteHeader({ phoneDisplay, phoneTel }: { phoneDisplay: string; phoneTel: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-cream md:sticky md:top-0 md:z-40">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2 md:py-3">
        <AppLink href="/" data-bam-client-nav="1" className="min-w-0">
          <Image
            src="/brand/logo-mark.webp"
            alt="BAM Mobile Detailing"
            width={56}
            height={48}
            priority
          />
        </AppLink>
        <nav
          className="hidden flex-wrap items-center justify-end gap-x-4 gap-y-2 text-sm md:flex"
          aria-label="Primary"
        >
          {links
            .filter((link) => link.href !== '/gift-cards')
            .map((link) => (
              <AppLink key={link.href} href={link.href} data-bam-client-nav="1" className="text-ink">
                {link.label}
              </AppLink>
            ))}
          <a href={`tel:${phoneTel}`} className="text-ink">
            {phoneDisplay}
          </a>
          <AppLink className="text-ink" href="/gift-cards" data-bam-client-nav="1">
            Gift cards
          </AppLink>
          <AppLink
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#FFF212] px-5 text-sm font-semibold text-ink"
            href="/book"
            data-cta="book"
            data-bam-client-nav="1"
          >
            Get Pricing & Availability
          </AppLink>
        </nav>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
            <span className="block h-0.5 w-full bg-ink" />
            <span className="block h-0.5 w-full bg-ink" />
            <span className="block h-0.5 w-full bg-ink" />
          </span>
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-line px-4 py-3 md:hidden"
          aria-label="Mobile"
        >
          <ul className="grid gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <AppLink
                  href={link.href}
                  data-bam-client-nav="1"
                  className="block rounded-xl px-2 py-3 text-lg text-pine"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </AppLink>
              </li>
            ))}
            <li>
              <a href={`tel:${phoneTel}`} className="block rounded-xl px-2 py-3 text-lg text-pine">
                Call {phoneDisplay}
              </a>
            </li>
            <li>
              <AppLink
                href="/#pricing"
                data-bam-client-nav="1"
                className="block rounded-xl px-2 py-3 text-lg text-pine"
                onClick={() => setOpen(false)}
              >
                See pricing
              </AppLink>
            </li>
            <li>
              <AppLink
                href="/book"
                data-bam-client-nav="1"
                className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#FFF212] px-6 text-sm font-semibold text-ink"
                onClick={() => setOpen(false)}
              >
                Get Pricing & Availability
              </AppLink>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter({
  legalName,
  city,
  region,
  phoneSource,
  phoneDisplay,
  phoneTel,
  email,
}: {
  legalName: string;
  city: string;
  region: string;
  phoneSource: string;
  phoneDisplay: string;
  phoneTel: string;
  email: string;
}) {
  return (
    <footer className="bg-[#16224A] pb-28 text-paper md:pb-0">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">BAM</p>
          <p className="mt-2 text-sm">
            {legalName}. {city}, {region}.
          </p>
          <div className="mt-2 font-normal">
            <GoogleRatingLink tone="paper" />
          </div>
          <p className="mt-2 text-sm text-paper/75">{phoneSource}</p>
          <a className="mt-2 inline-block text-sm underline" href={`tel:${phoneTel}`}>
            {phoneDisplay}
          </a>
          <a className="mt-1 block text-sm underline" href={`mailto:${email}`}>
            {email}
          </a>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Visit</p>
          <ul className="mt-2 space-y-1">
            <li>
              <AppLink className="underline" href="/car-detailing" data-bam-client-nav="1">
                Full detailing
              </AppLink>
            </li>
            <li>
              <AppLink className="underline" href="/interior-detailing" data-bam-client-nav="1">
                Interior detailing
              </AppLink>
            </li>
            <li>
              <AppLink className="underline" href="/exterior-detailing" data-bam-client-nav="1">
                Exterior detailing
              </AppLink>
            </li>
            <li>
              <AppLink className="underline" href="/gift-cards" data-bam-client-nav="1">
                Gift cards
              </AppLink>
            </li>
            <li>
              <AppLink className="underline" href="/service-areas" data-bam-client-nav="1">
                Service area
              </AppLink>
            </li>
            <li>
              <AppLink className="underline" href="/faq" data-bam-client-nav="1">
                FAQ
              </AppLink>
            </li>
            <li>
              <AppLink className="underline" href="/contact-us" data-bam-client-nav="1">
                Contact
              </AppLink>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Policies</p>
          <ul className="mt-2 space-y-1">
            <li>
              <AppLink className="underline" href="/privacy-policy" data-bam-client-nav="1">
                Privacy
              </AppLink>
            </li>
            <li>
              <AppLink className="underline" href="/terms-of-service" data-bam-client-nav="1">
                Terms
              </AppLink>
            </li>
            <li>
              <AppLink className="underline" href="/cancellation-policy" data-bam-client-nav="1">
                Cancellation
              </AppLink>
            </li>
            <li>
              <AppLink className="underline" href="/accessibility" data-bam-client-nav="1">
                Accessibility
              </AppLink>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function StagingBanner({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="bg-ink px-4 py-2 text-center text-sm text-paper">
      Staging preview. This is not the live BAM website. Search engines are asked not to index it.
    </div>
  );
}

export function MobileBookBar() {
  const path = usePathname();
  if (path === '/book' || path.startsWith('/gift-cards') || path.startsWith('/admin')) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-line bg-paper px-4 py-3 shadow-[0_-8px_24px_rgba(32,32,32,0.06)] md:hidden">
      <a
        data-cta="call"
        href={`tel:${business.phoneTel}`}
        className="text-sm font-semibold text-ink"
      >
        Call Us
      </a>
      <AppLink data-cta="sticky-book" data-bam-client-nav="1" href="/book" className={`${pillClass} flex-1`}>
        Pricing & Availability
      </AppLink>
    </div>
  );
}
