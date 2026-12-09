import { notFound } from 'next/navigation';
import {
  business,
  cityPages,
  formatFromPrice,
  lowestPriceCents,
  maintenancePlans,
  policies,
  services,
  sizeClasses,
} from '@bam/db/catalog';
import { faqs } from '@/content/faq';
import { findPath } from '@/content/paths';
import { reviewLines } from '@bam/db/reviews';
import Image from 'next/image';
import { servicePhotos } from '@/content/photos';
import { GoogleRatingLink, MoreReviews, ReviewQuote } from './Reviews';
import { TrustStrip } from './TrustStrip';
import { JsonLd } from './JsonLd';
import { ContactForm } from './ContactForm';
import { ZipChecker } from './ZipChecker';
import { breadcrumb, faqSchema, serviceSchema } from '@/lib/schema';

function Shell({
  kicker,
  title,
  lede,
  children,
}: {
  kicker?: string;
  title: string;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <main id="content" className="mx-auto max-w-3xl px-4 py-10">
      {kicker ? (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">{kicker}</p>
      ) : null}
      <h1 className="mt-2 font-serif text-4xl leading-tight">{title}</h1>
      {lede ? <p className="mt-4 text-lg leading-relaxed text-ink/80">{lede}</p> : null}
      <div className="mt-6 space-y-4 text-base leading-relaxed">{children}</div>
    </main>
  );
}

export function PageView({ path }: { path: string }) {
  const meta = findPath(path);
  if (!meta) notFound();

  if (path === '/services') {
    return (
      <Shell kicker="Services" title={meta.title} lede={meta.description}>
        <div className="grid gap-8">
          {(
            [
              ['Full detailing', servicePhotos.full],
              ['Interior detailing', servicePhotos.interior],
              ['Exterior detailing', servicePhotos.exterior],
            ] as const
          ).map(([label, photos]) => (
            <figure key={label}>
              <figcaption className="text-xs font-semibold uppercase tracking-[0.16em] text-pine">
                {label}
              </figcaption>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {photos.map((photo) => (
                  <li key={photo.src}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      className="h-56 w-full object-cover"
                      sizes="(max-width: 768px) 100vw, 480px"
                    />
                  </li>
                ))}
              </ul>
            </figure>
          ))}
        </div>
        <ul className="grid gap-3">
          {services.map((service) => (
            <li key={service.id} className="rounded-2xl border border-line bg-paper p-4">
              <h2 className="font-serif text-2xl">{service.name}</h2>
              <p className="mt-1 text-sm text-ink/75">{service.summary}</p>
              <p className="mt-2 text-sm font-semibold text-clay">
                {formatFromPrice(lowestPriceCents(service.prices))}
              </p>
            </li>
          ))}
        </ul>
        <p>
          Machine polishing is part of the BAM detail and BAM exterior services. A separate ceramic
          coating that lasts for years is not on the menu. Fleet work is arranged by phone.
        </p>
      </Shell>
    );
  }

  if (path === '/pricing') {
    return (
      <Shell
        kicker="Pricing"
        title="Prices by vehicle size"
        lede="Prices are by vehicle size. A car is the starting price. Larger vehicles cost more."
      >
        <div className="overflow-x-auto rounded-2xl border border-line bg-paper">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="p-3">Service</th>
                {sizeClasses.map((size) => (
                  <th key={size.id} className="p-3">
                    {size.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id} className="border-b border-line last:border-0">
                  <th className="p-3 font-medium">{service.name}</th>
                  {sizeClasses.map((size) => (
                    <td key={size.id} className="p-3 text-clay">
                      {formatFromPrice(service.prices[size.id]).replace('From ', '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          {policies.deposit} {policies.payment} {policies.cancellation}
        </p>
        <p>{policies.guarantee}</p>
        <a
          className="inline-flex min-h-12 items-center bg-pine px-6 font-semibold text-paper"
          href="/book"
          data-cta="book"
        >
          Book online
        </a>
      </Shell>
    );
  }

  const group =
    path === '/car-detailing'
      ? 'full'
      : path === '/interior-detailing'
        ? 'interior'
        : path === '/exterior-detailing'
          ? 'exterior'
          : null;
  if (group) {
    const listed = services.filter((service) => service.group === group);
    return (
      <Shell kicker="Service" title={meta.title} lede={meta.description}>
        <JsonLd data={serviceSchema(meta.title, meta.description, path)} />
        <JsonLd data={breadcrumb(path, meta.title)} />
        <TrustStrip compact />
        <ul className="grid gap-3 sm:grid-cols-2">
          {servicePhotos[group].map((photo) => (
            <li key={photo.src}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                className="h-56 w-full object-cover"
                sizes="(max-width: 768px) 100vw, 420px"
              />
            </li>
          ))}
        </ul>
        <div data-section="social-proof">
          <GoogleRatingLink />
          <ReviewQuote
            author={group === 'interior' ? reviewLines.stains.author : reviewLines.results.author}
            text={group === 'interior' ? reviewLines.stains.text : reviewLines.results.text}
          />
        </div>
        <div className="grid gap-4" data-section="result">
          {listed.map((service) => (
            <article key={service.id} className="rounded-2xl border border-line bg-paper p-4">
              <h2 className="font-serif text-2xl uppercase">{service.name}</h2>
              <p className="mt-1 text-lg font-semibold text-clay">
                {formatFromPrice(lowestPriceCents(service.prices))}
              </p>
              <p className="mt-2 text-sm">{service.result}</p>
              <p className="mt-2 text-sm text-ink/70">
                {service.durationLabel}. {service.audience}
              </p>
              <ul className="mt-3 list-disc pl-5 text-sm">
                {service.inclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <table className="mt-3 w-full text-left text-sm">
                <tbody>
                  {sizeClasses.map((size) => (
                    <tr key={size.id} className="border-t border-line">
                      <th className="py-2 pr-3 font-medium">{size.name}</th>
                      <td className="py-2">
                        {formatFromPrice(service.prices[size.id]).replace('From ', '')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <ReviewQuote author={reviewLines.results.author} text={reviewLines.results.text} />
              <a
                data-cta="book-service"
                className="mt-3 inline-flex min-h-11 items-center font-semibold text-brass underline"
                href={`/book?service=${service.slug}`}
              >
                Book online
              </a>
            </article>
          ))}
        </div>
        {path === '/exterior-detailing' ? (
          <p className="text-sm">
            Exterior Essentials is not available to book online. Call if that is the visit you want.
          </p>
        ) : null}
        <p className="text-sm">{policies.headliner}</p>
        <p className="text-sm">{policies.polishWeather}</p>
      </Shell>
    );
  }

  if (path === '/ceramic-coating' || path === '/paint-correction') {
    return (
      <Shell kicker="Not offered" title={meta.title} lede={meta.description}>
        <p>
          {path === '/paint-correction'
            ? 'Machine polishing is included in the BAM detail and BAM exterior services. A separate paint-correction menu is not offered.'
            : 'A multi-year ceramic coating is not offered. Deluxe and BAM services include a six-month ceramic sealant where listed.'}
        </p>
        <a className="font-semibold text-pine underline" href="/car-detailing">
          See the services
        </a>
      </Shell>
    );
  }

  if (path === '/maintenance-detailing') {
    return (
      <Shell kicker="Memberships" title={meta.title} lede={meta.description}>
        <ul className="grid gap-3">
          {maintenancePlans.map((plan) => (
            <li
              key={plan.id}
              className="rounded-2xl border border-line bg-paper p-4"
              data-section="result"
            >
              <h2 className="font-serif text-2xl uppercase">{plan.name}</h2>
              <p className="mt-1 font-semibold text-clay">
                From ${(plan.amountCents / 100).toFixed(2)}
              </p>
              <p className="mt-1 text-sm">
                {plan.durationLabel}. {plan.frequency}.
              </p>
              <ul className="mt-2 list-disc pl-5 text-sm">
                {plan.inclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-2 text-sm">
                This is a starting price and is not in online booking yet. Call to set it up.
              </p>
            </li>
          ))}
        </ul>
      </Shell>
    );
  }

  if (path === '/fleet-detailing') {
    return (
      <Shell kicker="Fleets" title={meta.title} lede={meta.description}>
        <p>Tell us how many vehicles you have and where they park. Call {business.phoneDisplay}.</p>
        <ContactForm topic="Fleet" />
      </Shell>
    );
  }

  if (path === '/service-areas') {
    return (
      <Shell kicker="Service area" title="Where we come to you" lede={policies.serviceArea}>
        <ZipChecker />
        <ul className="grid gap-2 sm:grid-cols-2">
          {cityPages.map((city) => (
            <li key={city.slug}>
              <a
                className="block rounded-2xl border border-line bg-paper px-4 py-3 text-pine"
                href={`/service-areas/${city.slug}`}
              >
                {city.name}, KY
              </a>
            </li>
          ))}
        </ul>
      </Shell>
    );
  }

  if (path.startsWith('/service-areas/')) {
    const slug = path.split('/').pop() ?? '';
    const city = cityPages.find((item) => item.slug === slug);
    if (!city) notFound();
    return (
      <Shell kicker="City page" title={meta.title} lede={meta.description}>
        <JsonLd data={serviceSchema(`Mobile detailing in ${city.name}`, meta.description, path)} />
        <JsonLd data={breadcrumb(path, city.name)} />
        <p>
          {policies.serviceArea} In {city.name}, we come to your home or workplace.{' '}
          {policies.zipListed}
        </p>
        <a
          className="inline-flex min-h-12 items-center bg-pine px-6 font-semibold text-paper"
          href="/book"
          data-cta="book"
        >
          Book online
        </a>
      </Shell>
    );
  }

  if (path === '/faq') {
    return (
      <Shell kicker="FAQ" title="Questions" lede={meta.description}>
        <JsonLd data={faqSchema(faqs)} />
        <dl className="divide-y divide-line rounded-2xl border border-line bg-paper">
          {faqs.map((faq) => (
            <div key={faq.question} className="px-4 py-4">
              <dt className="font-semibold">{faq.question}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/80">{faq.answer}</dd>
            </div>
          ))}
        </dl>
        <a
          className="inline-flex min-h-12 items-center bg-pine px-6 font-semibold text-paper"
          href="/book"
          data-cta="book"
        >
          Book online
        </a>
      </Shell>
    );
  }

  if (path === '/reviews') {
    return (
      <Shell kicker="Reviews" title="Google reviews" lede={meta.description}>
        <div data-section="social-proof">
          <GoogleRatingLink />
          <MoreReviews />
        </div>
      </Shell>
    );
  }

  if (path === '/gallery') {
    return (
      <Shell kicker="Gallery" title="From the visits" lede="Photographs from BAM detailing visits.">
        <p>More photographs are added as they are taken of real jobs.</p>
      </Shell>
    );
  }

  if (path === '/gift-cards') {
    return (
      <Shell kicker="Gift cards" title="Gift cards" lede={policies.giftCards}>
        <a
          className="inline-flex min-h-12 items-center bg-pine px-6 font-semibold text-paper"
          href="/book"
          data-cta="book"
        >
          Book online
        </a>
      </Shell>
    );
  }

  if (path === '/blog') {
    return (
      <Shell kicker="Blog" title={meta.title} lede={meta.description}>
        <ul className="space-y-3">
          <li>
            <a className="font-semibold text-pine underline" href="/blog/spring-pollen-outline">
              Spring pollen — outline only
            </a>
          </li>
          <li>
            <a className="font-semibold text-pine underline" href="/blog/winter-salt-outline">
              Winter salt — outline only
            </a>
          </li>
        </ul>
      </Shell>
    );
  }

  if (path === '/blog/spring-pollen-outline' || path === '/blog/winter-salt-outline') {
    return (
      <Shell kicker="Draft outline" title={meta.title} lede="Not an article. Do not publish this.">
        <p>
          A future post could cover what sticks to paint in this season and when a maintenance visit
          helps. No advice is written yet.
        </p>
      </Shell>
    );
  }

  if (path === '/contact-us') {
    return (
      <Shell kicker="Contact" title="Talk to BAM" lede={meta.description}>
        <p>
          Phone {business.phoneDisplay}. {business.hours} Email {business.email}.
        </p>
        <ContactForm topic="General" />
      </Shell>
    );
  }

  if (path === '/about') {
    return (
      <Shell kicker="About BAM" title="A Lexington detailing company" lede={meta.description}>
        <TrustStrip />
        <div className="mt-4" data-section="social-proof">
          <GoogleRatingLink />
        </div>
        <p>
          {business.founder} founded {business.legalName} in {business.city} in{' '}
          {business.foundedYear}. The technicians, including Connor and Hayden, do the work. BAM is
          mobile only. There is no shop to drop the car at.
        </p>
      </Shell>
    );
  }

  if (path === '/guarantee') {
    return (
      <Shell title="24-hour satisfaction guarantee" lede={policies.guarantee}>
        <a
          className="inline-flex min-h-12 items-center bg-pine px-6 font-semibold text-paper"
          href="/book"
          data-cta="book"
        >
          Book online
        </a>
      </Shell>
    );
  }

  if (path === '/first-responders-veterans') {
    return (
      <Shell title={meta.title} lede={meta.description}>
        <p>{policies.veterans}</p>
      </Shell>
    );
  }

  if (path === '/referral') {
    return (
      <Shell title={meta.title} lede={meta.description}>
        <p>A referral program is not open yet.</p>
      </Shell>
    );
  }

  if (path === '/careers') {
    return (
      <Shell title={meta.title} lede={meta.description}>
        <p>
          There is no open role listed. Call {business.phoneDisplay} if you want to ask about
          working on a van.
        </p>
      </Shell>
    );
  }

  return (
    <Shell title={meta.title} lede={meta.description}>
      <p>{policies.cancellation}</p>
      <p>{policies.weather}</p>
      <p>{policies.deposit}</p>
      <p>{policies.payment}</p>
      <p>{policies.guarantee}</p>
      <a
        className="inline-flex min-h-12 items-center bg-pine px-6 font-semibold text-paper"
        href="/book"
        data-cta="book"
      >
        Book online
      </a>
      {path === '/sms-terms' ? (
        <p>
          Text messages about a visit are optional. Reply STOP to opt out. Marketing texts are not
          sent from this site.
        </p>
      ) : null}
      {path === '/accessibility' ? (
        <p>If a page is hard to use, call {business.phoneDisplay}.</p>
      ) : null}
      {path === '/privacy-policy' ? (
        <p>
          We store the details you submit to book a visit. We do not store card numbers. We do not
          sell a list.
        </p>
      ) : null}
    </Shell>
  );
}
