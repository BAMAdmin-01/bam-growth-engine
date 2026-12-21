'use client';

import {
  addons,
  formatPrice,
  highestPriceCents,
  lowestPriceCents,
  services,
} from '@bam/db/catalog';
import { bookHref, priceCaption, type PricingChoice } from '@/lib/pricing-search';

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

function listed(group: 'full' | 'interior' | 'exterior') {
  return services.filter(
    (service) => service.group === group && service.kind === 'package' && service.bookable,
  );
}

export function HomeServices({ choice = null }: { choice?: PricingChoice | null }) {
  const full = listed('full');
  const interior = listed('interior');
  const exterior = listed('exterior');
  const caption = priceCaption(choice);

  return (
    <div className="mt-8 md:mt-12">
      <ul className="grid gap-4 md:grid-cols-3 md:items-stretch md:gap-5">
        {full.map((service) => {
          const featured = service.slug === 'deluxe';
          const range = priceRange(service.prices);
          return (
            <li
              key={service.id}
              data-service={service.slug}
              data-popular={featured ? 'true' : undefined}
              className={`flex flex-col rounded-3xl bg-paper px-4 py-5 shadow-[0_10px_30px_rgba(32,32,32,0.06)] md:px-5 md:py-6 ${
                featured ? 'border-2 border-pine ring-2 ring-pine/15' : 'border border-line'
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
              <p className="mt-2 text-sm text-ink/70">{service.durationLabel}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{service.summary}</p>
              <ul className="mt-4 grid flex-1 gap-2 text-sm leading-relaxed text-ink/80">
                {service.slug === 'deluxe' ? (
                  <li className="font-semibold text-ink">Everything in Essentials +</li>
                ) : null}
                {service.slug === 'bam-detail' ? (
                  <li className="font-semibold text-ink">Everything in Deluxe +</li>
                ) : null}
                {(service.slug === 'deluxe'
                  ? [
                      'Gtechniq 6-month ceramic sealant',
                      'Dash, panels, and console cleaned, with UV protectant',
                      'Cloth seats and carpets dry shampooed',
                      'Leather seats exfoliated',
                    ]
                  : service.slug === 'bam-detail'
                    ? [
                        'Single-step machine polish and paint enhancement',
                        'Full interior steam clean and cabin decontamination',
                        'Cloth seats and carpets shampooed with heated extraction and steam',
                      ]
                    : service.inclusions
                ).map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-0.5 text-pine" aria-hidden="true">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                data-cta="book-service"
                href={bookHref(service.slug, choice)}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#FFF212] px-5 text-sm font-semibold text-ink"
              >
                Book now
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 text-center md:mt-14">
        <h3 className="font-serif text-2xl uppercase leading-none text-brand md:text-3xl">
          Only need half the detail?
        </h3>
      </div>
      <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-5">
        {[
          { title: 'Interior only', items: interior },
          { title: 'Exterior only', items: exterior },
        ].map((panel) => (
          <section
            key={panel.title}
            className="rounded-3xl border border-line bg-paper px-4 py-5 shadow-[0_10px_30px_rgba(32,32,32,0.06)] md:px-5 md:py-6"
          >
            <h4 className="font-serif text-2xl uppercase leading-none">{panel.title}</h4>
            <ul className="mt-5 grid gap-4">
              {panel.items.map((service) => (
                <li key={service.id} className="border-t border-line pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold">{service.name}</span>
                    <span className="shrink-0 text-sm font-semibold">
                      {livePrice(service.prices, choice)}
                    </span>
                  </div>
                  {caption ? <p className="mt-1 text-xs font-semibold text-ink/70">{caption}</p> : null}
                  <a
                    data-cta="book-service"
                    href={bookHref(service.slug, choice)}
                    className="mt-2 inline-flex text-sm font-semibold text-pine underline"
                  >
                    Book now
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="mt-12 md:mt-16" aria-labelledby="upgrades-heading">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-pine">
          Upgrades
        </p>
        <h3
          id="upgrades-heading"
          className="mt-2 text-center font-serif text-2xl uppercase leading-none text-brand md:text-3xl"
        >
          Add an upgrade when you book.
        </h3>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-ink/80">
          Upgrades can be added during online booking. Ceramic sealant is offered with Essentials
          Detail, because Deluxe and BAM services already include it.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {addons
            .filter((addon) => addon.bookable)
            .map((addon) => (
              <li
                key={addon.id}
                className="flex items-start justify-between gap-3 rounded-3xl border border-line bg-paper px-4 py-4"
              >
                <span>
                  <span className="block font-semibold">{addon.name}</span>
                  <span className="mt-1 block text-sm text-ink/70">{addon.summary}</span>
                </span>
                <span className="shrink-0 text-sm font-semibold">
                  {dollars(addon.prices.car ?? 0)}
                </span>
              </li>
            ))}
        </ul>
        <div className="mt-6 flex justify-center">
          <a
            data-cta="book"
            href="/book"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#FFF212] px-6 text-sm font-semibold text-ink"
          >
            Book now
          </a>
        </div>
      </section>
    </div>
  );
}
