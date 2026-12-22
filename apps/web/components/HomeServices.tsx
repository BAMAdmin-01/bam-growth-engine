'use client';

import { useLayoutEffect, useState } from 'react';
import { readPricingTab, writePricingTab, type PricingTab } from '@/lib/pricing-session';
import { highestPriceCents, lowestPriceCents, serviceDurationLabel, services } from '@bam/db/catalog';
import { AppLink } from '@/components/AppLink';
import { serviceBookHref } from '@/lib/booking-href';
import { priceCaption, type PricingChoice } from '@/lib/pricing-search';
import { formatPrice } from '@bam/db/catalog';

type Group = PricingTab;

const tabs: Array<{ id: Group; label: string }> = [
  { id: 'full', label: 'Full Detail' },
  { id: 'interior', label: 'Interior Only' },
  { id: 'exterior', label: 'Exterior Only' },
];

function dollars(cents: number): string {
  const formatted = formatPrice(cents);
  return formatted.endsWith('.00') ? formatted.slice(0, -3) : formatted;
}

function startingPrice(prices: (typeof services)[number]['prices']): string {
  const cents = lowestPriceCents(prices);
  if (cents === null) return 'Price on request';
  return `From ${dollars(cents)}`;
}

function priceRange(prices: (typeof services)[number]['prices']): string | null {
  const low = lowestPriceCents(prices);
  const high = highestPriceCents(prices);
  if (low === null || high === null) return null;
  if (low === high) return dollars(low);
  return `${dollars(low)}–${dollars(high)}`;
}

function livePrice(
  prices: (typeof services)[number]['prices'],
  choice: PricingChoice | null,
): string {
  if (!choice) return startingPrice(prices);
  const cents = prices[choice.sizeId];
  if (cents === null) return 'Price on request';
  return dollars(cents);
}

function listed(group: Group) {
  return services.filter(
    (service) => service.group === group && service.kind === 'package' && service.bookable,
  );
}

const previousService: Record<string, string> = {
  deluxe: 'essentials',
  'bam-detail': 'deluxe',
  'interior-deluxe': 'interior',
  'bam-exterior': 'exterior',
};

function alreadyCovered(previous: string[], inclusion: string): boolean {
  const current = inclusion.toLowerCase();
  return previous.some((item) => {
    const prior = item.toLowerCase();
    if (prior === current) return true;
    if (prior.startsWith(current) && /[\s,]/.test(prior.charAt(current.length))) return true;
    return prior.includes('window') && current.includes('window') && prior.includes('inside and out');
  });
}

function keyInclusions(service: (typeof services)[number]): string[] {
  const previousSlug = previousService[service.slug];
  if (!previousSlug) return service.inclusions.slice(0, 4);
  const previous = services.find((item) => item.slug === previousSlug);
  if (!previous) return service.inclusions;
  const extras = service.inclusions.filter((item) => !alreadyCovered(previous.inclusions, item));
  return extras.length > 0 ? extras : service.inclusions.slice(0, 4);
}

function showsEveryInclusion(service: (typeof services)[number]): boolean {
  return service.slug === 'essentials' || service.slug === 'interior';
}

export function HomeServices({
  choice = null,
  lockedGroup,
}: {
  choice?: PricingChoice | null;
  lockedGroup?: Group;
}) {
  const [group, setGroup] = useState<Group>(lockedGroup ?? 'full');
  const [open, setOpen] = useState<string | null>(null);
  const [zipTick, setZipTick] = useState(0);

  useLayoutEffect(() => {
    setGroup(lockedGroup ?? readPricingTab());
    setZipTick((value) => value + 1);
    const refresh = () => setZipTick((value) => value + 1);
    window.addEventListener('bam-zip-checked', refresh);
    return () => window.removeEventListener('bam-zip-checked', refresh);
  }, [lockedGroup]);
  const caption = priceCaption(choice);
  const items = listed(group);

  return (
    <div className="mt-8 md:mt-10">
      {lockedGroup ? null : (
      <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Service type">
        {tabs.map((tab) => {
          const on = tab.id === group;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={on}
              className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
                on ? 'bg-pine text-paper' : 'border border-line bg-paper text-ink'
              }`}
              onClick={() => {
                setGroup(tab.id);
                writePricingTab(tab.id);
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      )}

      <ul className={`${lockedGroup ? '' : 'mt-6 '}grid gap-4 md:items-stretch md:gap-5 ${items.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {items.map((service) => {
          const featured = service.slug === 'deluxe';
          const range = priceRange(service.prices);
          const expanded = open === service.slug;
          const showAll = showsEveryInclusion(service);
          return (
            <li
              key={service.id}
              data-service={service.slug}
              data-popular={featured ? 'true' : undefined}
              className={`flex flex-col rounded-3xl bg-white px-4 py-5 md:px-5 md:py-6 ${
                featured
                  ? 'border-2 border-[#364E9B] shadow-[0_16px_36px_rgba(54,78,155,0.2)]'
                  : 'border border-[#cfc8b8] shadow-[0_12px_28px_rgba(32,32,32,0.1)]'
              }`}
            >
              {featured ? (
                <p className="mb-3 inline-flex w-fit rounded-full bg-pine px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper">
                  MOST POPULAR
                </p>
              ) : (
                <p className="mb-3 h-[1.625rem]" aria-hidden="true" />
              )}
              <h3 className="font-serif text-2xl uppercase leading-none">{service.name}</h3>
              <p className="mt-4 text-3xl font-semibold">{livePrice(service.prices, choice)}</p>
              {caption ? (
                <p className="mt-1 text-sm font-semibold text-ink/80">{caption}</p>
              ) : range ? (
                <p className="mt-1 text-sm font-semibold text-ink/80">{range} by vehicle size</p>
              ) : null}
              <p className="mt-2 text-sm text-ink/70">
                {serviceDurationLabel(service.slug, choice?.sizeId)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{service.audience}</p>
              <ul className="mt-4 grid flex-1 gap-2 text-sm leading-relaxed text-ink/80">
                {service.slug === 'deluxe' ? (
                  <li className="font-semibold text-ink">Everything in Essentials +</li>
                ) : null}
                {service.slug === 'bam-detail' ? (
                  <li className="font-semibold text-ink">Everything in Deluxe +</li>
                ) : null}
                {service.slug === 'interior-deluxe' ? (
                  <li className="font-semibold text-ink">Everything in Essentials Interior +</li>
                ) : null}
                {service.slug === 'bam-exterior' ? (
                  <li className="font-semibold text-ink">Everything in Deluxe Exterior +</li>
                ) : null}
                {(expanded || showAll ? service.inclusions : keyInclusions(service)).map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-0.5 text-pine" aria-hidden="true">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              {showAll ? null : (
                <button
                  type="button"
                  className="mt-3 text-left text-sm font-semibold text-pine underline"
                  onClick={() => setOpen(expanded ? null : service.slug)}
                >
                  {expanded ? 'Hide full inclusions' : 'View full inclusions'}
                </button>
              )}
              <AppLink
                data-cta="book-service"
                data-bam-client-nav="1"
                data-cta-track="1"
                data-cta-section="upfront_pricing"
                data-cta-text="Book Now"
                data-cta-type="primary"
                data-cta-destination={
                  zipTick > 0 ? serviceBookHref(service.slug, choice) : `/book?service=${service.slug}`
                }
                href={zipTick > 0 ? serviceBookHref(service.slug, choice) : `/book?service=${service.slug}`}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#FFF212] px-5 text-sm font-semibold text-ink"
              >
                Book Now
              </AppLink>
            </li>
          );
        })}
      </ul>

      <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-ink/80">
        Need pet hair removal, stain treatment, odor removal or additional protection? Customize your
        detail during booking.
      </p>
    </div>
  );
}
