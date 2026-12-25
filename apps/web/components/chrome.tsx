'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { business } from '@bam/db/catalog';
import { GoogleRatingLink } from '@/components/Reviews';
import { AppLink } from '@/components/AppLink';
import { pillClass } from '@/components/design';
const sectionLinks = [
  { href: '/#pricing', label: 'Pricing' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/#service-area', label: 'Service Areas' },
];

const serviceMenu = [
  { href: '/car-detailing', label: 'Full Detailing' },
  {
    href: '/interior-detailing',
    label: 'Interior Detailing',
    items: [
      { href: '/pet-hair-removal', label: 'Pet Hair Removal' },
      { href: '/interior-detailing#carpet-upholstery', label: 'Carpet & Upholstery' },
      { href: '/stain-odor-removal', label: 'Stain Removal' },
      { href: '/interior-detailing#odor', label: 'Odor & Mold Remediation' },
    ],
  },
  {
    href: '/exterior-detailing',
    label: 'Exterior Detailing',
    items: [
      { href: '/headlight-restoration', label: 'Headlight Restoration' },
      { href: '/exterior-detailing#ceramic-sealant', label: 'Ceramic Sealant' },
    ],
  },
] as const;

function PhoneButton({ phoneDisplay, phoneTel }: { phoneDisplay: string; phoneTel: string }) {
  const label = `Call ${phoneDisplay}`;
  return (
    <a
      href={`tel:${phoneTel}`}
      aria-label={label}
      title={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-ink"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.4 21 3 13.6 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z" />
      </svg>
    </a>
  );
}

function ServicesDropdown() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const locked = useRef(false);
  const closeTimer = useRef(0);

  function cancelClose() {
    window.clearTimeout(closeTimer.current);
  }

  function openMenu() {
    cancelClose();
    setOpen(true);
  }

  function closeMenu() {
    cancelClose();
    locked.current = false;
    setOpen(false);
  }

  function scheduleClose() {
    if (locked.current) return;
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), 250);
  }

  useEffect(() => () => cancelClose(), []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) closeMenu();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null) && !locked.current) {
          scheduleClose();
        }
      }}
    >
      <button
        type="button"
        className="text-ink"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="services-menu"
        onClick={() => {
          if (open && locked.current) {
            closeMenu();
            return;
          }
          locked.current = true;
          openMenu();
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') closeMenu();
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            locked.current = true;
            openMenu();
          }
        }}
      >
        Services
      </button>
      {open ? (
        <div className="absolute left-0 top-full z-50 w-72 pt-2" onMouseEnter={openMenu}>
          <div
            id="services-menu"
            role="menu"
            className="rounded-3xl border border-line bg-paper p-3 shadow-[0_10px_30px_rgba(32,32,32,0.08)]"
          >
            {serviceMenu.map((item) => (
              <div key={item.href} className="py-1">
                <AppLink
                  role="menuitem"
                  href={item.href}
                  data-bam-client-nav="1"
                  className="block rounded-xl px-3 py-2 text-sm font-semibold text-ink"
                  onClick={closeMenu}
                >
                  {item.label}
                </AppLink>
                {'items' in item
                  ? item.items.map((child) => (
                      <AppLink
                        key={child.href}
                        role="menuitem"
                        href={child.href}
                        data-bam-client-nav="1"
                        className="block rounded-xl px-5 py-1.5 text-sm text-ink/80"
                        onClick={closeMenu}
                      >
                        {child.label}
                      </AppLink>
                    ))
                  : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function SiteHeader({ phoneDisplay, phoneTel }: { phoneDisplay: string; phoneTel: string }) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  return (
    <header className="bg-cream md:sticky md:top-0 md:z-40 md:border-b md:border-line">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-2 md:py-3">
        <AppLink href="/" data-bam-client-nav="1" className="min-w-0 justify-self-start">
          <Image
            src="/brand/logo-mark.webp"
            alt="BAM Mobile Detailing"
            width={68}
            height={58}
            className="h-[3.35rem] w-auto"
            priority
          />
        </AppLink>
        <nav
          className="col-start-2 hidden flex-nowrap items-center justify-center gap-x-5 text-sm md:flex"
          aria-label="Primary"
        >
          <ServicesDropdown />
          {sectionLinks.map((link) => (
            <AppLink key={link.href} href={link.href} data-bam-client-nav="1" className="text-ink">
              {link.label}
            </AppLink>
          ))}
        </nav>
        <div className="col-start-3 flex items-center justify-end gap-2 justify-self-end">
          <div className="hidden items-center gap-2 md:flex">
            <PhoneButton phoneDisplay={phoneDisplay} phoneTel={phoneTel} />
            <AppLink
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#FFF212] px-5 text-sm font-semibold text-ink"
              href="/book"
              data-cta="book"
              data-bam-client-nav="1"
            >
              Book Now
            </AppLink>
          </div>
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
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-line px-4 py-3 md:hidden"
          aria-label="Mobile"
        >
          <ul className="grid gap-1">
            <li>
              <button
                type="button"
                className="flex min-h-12 w-full items-center justify-between rounded-xl px-2 py-3 text-left text-lg text-pine"
                aria-expanded={servicesOpen}
                aria-controls="mobile-services"
                onClick={() => setServicesOpen((value) => !value)}
              >
                Services
                <span aria-hidden="true">{servicesOpen ? '–' : '+'}</span>
              </button>
              {servicesOpen ? (
                <ul id="mobile-services" className="mb-2 grid gap-1 pl-3">
                  {serviceMenu.map((item) => (
                    <li key={item.href}>
                      <AppLink
                        href={item.href}
                        data-bam-client-nav="1"
                        className="block rounded-xl px-2 py-2 text-base text-pine"
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                      </AppLink>
                      {'items' in item
                        ? item.items.map((child) => (
                            <AppLink
                              key={child.href}
                              href={child.href}
                              data-bam-client-nav="1"
                              className="block rounded-xl px-4 py-2 text-sm text-pine"
                              onClick={() => setOpen(false)}
                            >
                              {child.label}
                            </AppLink>
                          ))
                        : null}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
            {sectionLinks.map((link) => (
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
              <AppLink
                href="/about"
                data-bam-client-nav="1"
                className="block rounded-xl px-2 py-3 text-lg text-pine"
                onClick={() => setOpen(false)}
              >
                About
              </AppLink>
            </li>
            <li>
              <AppLink
                href="/gift-cards"
                data-bam-client-nav="1"
                className="block rounded-xl px-2 py-3 text-lg text-pine"
                onClick={() => setOpen(false)}
              >
                Gift Cards
              </AppLink>
            </li>
            <li className="px-2 py-2">
              <PhoneButton phoneDisplay={phoneDisplay} phoneTel={phoneTel} />
            </li>
            <li>
              <AppLink
                href="/book"
                data-bam-client-nav="1"
                className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#FFF212] px-6 text-sm font-semibold text-ink"
                onClick={() => setOpen(false)}
              >
                Book Now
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
              <AppLink className="underline" href="/about" data-bam-client-nav="1">
                About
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
        aria-label="Call BAM Mobile Detailing"
        className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-line bg-paper text-ink"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
          <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.4 21 3 13.6 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z" />
        </svg>
      </a>
      <AppLink data-cta="sticky-book" data-bam-client-nav="1" href="/book" className={`${pillClass} min-w-0 flex-1`}>
        Book Now
      </AppLink>
    </div>
  );
}
