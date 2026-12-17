'use client';

import Image from 'next/image';
import { useState } from 'react';
import { business } from '@bam/db/catalog';
import { GoogleRatingLink } from '@/components/Reviews';
import { pillClass, pillGhostClass } from '@/components/design';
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
    <header className="bg-cream">
      <p className="border-b border-line bg-paper px-3 py-2 text-center font-sans text-xs leading-snug">
        <span className="inline-block">24-hour satisfaction guarantee</span>
        {' · '}
        <span className="inline-block">You don&apos;t need to be home</span>
        {' · '}
        <span className="inline-block">We bring water, power & equipment</span>
      </p>
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <a href="/" className="min-w-0">
          <Image
            src="/brand/logo-mark.webp"
            alt="BAM Mobile Detailing"
            width={56}
            height={48}
            priority
          />
        </a>
        <nav
          className="hidden flex-wrap items-center justify-end gap-x-4 gap-y-2 text-sm md:flex"
          aria-label="Primary"
        >
          {links
            .filter((link) => link.href !== '/gift-cards')
            .map((link) => (
              <a key={link.href} href={link.href} className="text-ink">
                {link.label}
              </a>
            ))}
          <a href={`tel:${phoneTel}`} className="text-ink">
            {phoneDisplay}
          </a>
          <a className={pillGhostClass} href="/gift-cards">
            Gift cards
          </a>
          <a className={pillClass} href="/book" data-cta="book">
            Book now
          </a>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <a className={pillClass} href="/book" data-cta="book">
            Book now
          </a>
          <button
            type="button"
            className={pillGhostClass}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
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
                <a
                  href={link.href}
                  className="block rounded-xl px-2 py-3 text-lg text-pine"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`tel:${phoneTel}`} className="block rounded-xl px-2 py-3 text-lg text-pine">
                Call {phoneDisplay}
              </a>
            </li>
            <li>
              <a href="/book" className={`${pillClass} mt-2 w-full`}>
                Book now
              </a>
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
    <footer className="mt-16 border-t border-line bg-paper text-ink">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">BAM</p>
          <p className="mt-2 text-sm">
            {legalName}. {city}, {region}.
          </p>
          <div className="mt-2 font-normal">
            <GoogleRatingLink />
          </div>
          <p className="mt-2 text-sm text-ink/70">{phoneSource}</p>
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
              <a className="underline" href="/car-detailing">
                Full detailing
              </a>
            </li>
            <li>
              <a className="underline" href="/interior-detailing">
                Interior detailing
              </a>
            </li>
            <li>
              <a className="underline" href="/exterior-detailing">
                Exterior detailing
              </a>
            </li>
            <li>
              <a className="underline" href="/maintenance-detailing">
                Maintenance
              </a>
            </li>
            <li>
              <a className="underline" href="/gift-cards">
                Gift cards
              </a>
            </li>
            <li>
              <a className="underline" href="/service-areas">
                Service area
              </a>
            </li>
            <li>
              <a className="underline" href="/faq">
                FAQ
              </a>
            </li>
            <li>
              <a className="underline" href="/contact-us">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Policies</p>
          <ul className="mt-2 space-y-1">
            <li>
              <a className="underline" href="/privacy-policy">
                Privacy
              </a>
            </li>
            <li>
              <a className="underline" href="/terms-of-service">
                Terms
              </a>
            </li>
            <li>
              <a className="underline" href="/cancellation-policy">
                Cancellation
              </a>
            </li>
            <li>
              <a className="underline" href="/accessibility">
                Accessibility
              </a>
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
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-line bg-paper px-4 py-3 shadow-[0_-8px_24px_rgba(32,32,32,0.06)] md:hidden">
      <a
        data-cta="call"
        href={`tel:${business.phoneTel}`}
        className="text-sm font-semibold text-ink"
      >
        Call
      </a>
      <a data-cta="sticky-book" href="/book" className={`${pillClass} flex-1`}>
        Book now
      </a>
    </div>
  );
}
