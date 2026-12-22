import { notFound } from 'next/navigation';
import {
  business,
  formatFromPrice,
  lowestPriceCents,
  policies,
  services,
  sizeClasses,
  formatPrice,
} from '@bam/db/catalog';
import { faqs } from '@/content/faq';
import { findPath } from '@/content/paths';
import { reviewLines } from '@bam/db/reviews';
import Image from 'next/image';
import { communityPhoto, servicePhotos, suburbanPhoto, techBlackwingPhoto } from '@/content/photos';
import { ServiceGroup } from './ServiceGroup';
import { GoogleRatingLink, MoreReviews, ReviewQuote } from './Reviews';
import { TrustStrip } from './TrustStrip';
import { BookNow } from './BookNow';
import { PricingBoard } from './PricingBoard';
import { SeePricing } from './SeePricing';
import { findServiceAreaPage, serviceAreaPages } from '@/content/service-area-pages';
import { cardClass, displayClass } from './design';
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
      {kicker ? <p className="text-sm text-ink/70">{kicker}</p> : null}
      <h1 className={`${displayClass} ${kicker ? 'mt-2' : ''}`}>{title}</h1>
      {lede ? <p className="mt-3 max-w-xl text-base leading-relaxed">{lede}</p> : null}
      <div className="mt-8 space-y-4 text-base leading-relaxed">{children}</div>
    </main>
  );
}

export function PageView({ path }: { path: string }) {
  const meta = findPath(path);
  if (!meta) notFound();

  if (path === '/services') {
    return (
      <Shell kicker="Services" title={meta.title} lede={meta.description}>
        <PricingBoard />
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
                      className="h-56 w-full rounded-3xl object-cover shadow-[0_10px_30px_rgba(32,32,32,0.06)]"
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
            <li key={service.id} className={cardClass}>
              <h2 className="font-serif text-2xl">{service.name}</h2>
              <p className="mt-1 text-sm text-ink/75">{service.summary}</p>
              <p className="mt-2 text-sm font-semibold">
                {formatFromPrice(lowestPriceCents(service.prices))}
              </p>
            </li>
          ))}
        </ul>
        <p>
          BAM Detail includes machine-applied wax. Machine polishing is part of BAM Exterior. A
          separate ceramic coating that lasts for years is not on the menu. Fleet work is arranged by
          phone.
        </p>
        <p>
          Need pet hair removal, stain treatment, odor removal or additional protection? Customize
          your detail during booking.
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
        <div className={`${cardClass} overflow-x-auto`}>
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
                    <td key={size.id} className="p-3">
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
        <BookNow />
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
    return (
      <Shell kicker="Service" title={meta.title} lede={meta.description}>
        <JsonLd data={serviceSchema(meta.title, meta.description, path)} />
        <JsonLd data={breadcrumb(path, meta.title)} />
        <TrustStrip compact />
        <ServiceGroup group={group} />
        <div data-section="social-proof">
          <GoogleRatingLink />
          <ReviewQuote
            author={group === 'interior' ? reviewLines.stains.author : reviewLines.results.author}
            text={group === 'interior' ? reviewLines.stains.text : reviewLines.results.text}
          />
        </div>
        {group === 'interior' ? <InteriorSpecialty /> : null}
        {group === 'exterior' ? <ExteriorSpecialty /> : null}
        <p className="text-sm leading-relaxed text-ink/80">
          Need pet hair removal, stain treatment, odor removal or additional protection? Customize
          your detail during booking.
        </p>
        {path === '/exterior-detailing' ? (
          <p className="text-sm">
            Exterior Essentials is not available to book online. Call if that is the visit you want.
          </p>
        ) : null}
      </Shell>
    );
  }

  if (
    path === '/pet-hair-removal' ||
    path === '/headlight-restoration' ||
    path === '/stain-odor-removal'
  ) {
    const slug =
      path === '/pet-hair-removal'
        ? 'pet-hair'
        : path === '/headlight-restoration'
          ? 'headlight-restoration'
          : 'stain-odor';
    return (
      <Shell kicker="Add-on" title={meta.title} lede={meta.description}>
        <AddonFacts slug={slug} />
        <BookNow />
      </Shell>
    );
  }

  if (path === '/ceramic-coating' || path === '/paint-correction') {
    return (
      <Shell kicker="Not offered" title={meta.title} lede={meta.description}>
        <p>
          {path === '/paint-correction'
            ? 'BAM Detail includes machine-applied wax. Machine polishing is part of BAM Exterior. A separate paint-correction menu is not offered.'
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
      <Shell kicker="Maintenance" title={meta.title} lede="Maintenance plans are not listed on this site yet.">
        <p>Call {business.phoneDisplay} if you want a repeat visit. Online booking is for single details.</p>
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

  if (path === '/service-areas' || path === '/service-area') {
    return (
      <Shell kicker="Service area" title="Where we come to you" lede={policies.serviceArea}>
        <Image
          src={suburbanPhoto.src}
          alt={suburbanPhoto.alt}
          width={suburbanPhoto.width}
          height={suburbanPhoto.height}
          className="h-56 w-full rounded-3xl object-cover"
          sizes="(max-width: 768px) 100vw, 720px"
        />
        <ZipChecker />
        <ul className="grid gap-2 sm:grid-cols-2">
          {serviceAreaPages.map((area) => (
            <li key={area.slug}>
              <a
                className="flex min-h-14 items-center rounded-3xl bg-paper px-4 text-ink shadow-[0_10px_30px_rgba(32,32,32,0.06)]"
                href={`/service-areas/${area.slug}`}
              >
                {area.name}
                {area.kind === 'neighborhood' ? ', Lexington' : ', KY'}
              </a>
            </li>
          ))}
        </ul>
      </Shell>
    );
  }

  if (path.startsWith('/service-areas/')) {
    const slug = path.split('/').pop() ?? '';
    const area = findServiceAreaPage(slug);
    if (!area) notFound();
    return (
      <Shell kicker={area.kind === 'neighborhood' ? 'Lexington neighborhood' : 'City page'} title={meta.title} lede={meta.description}>
        <JsonLd data={serviceSchema(`Mobile detailing in ${area.name}`, meta.description, path)} />
        <JsonLd data={breadcrumb(path, area.name)} />
        <p>
          We come to your home or workplace in {area.name}
          {area.kind === 'neighborhood' ? ', Lexington' : ''}. {area.feeLabel}
          {area.miles != null ? ` Audited drive distance: ${area.miles} miles.` : ''}{' '}
          {policies.zipListed}
        </p>
        <div className="flex flex-wrap gap-3">
          <BookNow />
          <SeePricing
            href="/#pricing"
            label="Get My Price"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-pine px-6 text-sm font-semibold text-pine"
          />
        </div>
      </Shell>
    );
  }

  if (path === '/faq') {
    return (
      <Shell kicker="FAQ" title="Questions" lede={meta.description}>
        <JsonLd data={faqSchema(faqs)} />
        <dl className={`${cardClass} divide-y divide-line`}>
          {faqs.map((faq) => (
            <div key={faq.question} className="px-4 py-4">
              <dt className="font-semibold">{faq.question}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/80">{faq.answer}</dd>
            </div>
          ))}
        </dl>
        <BookNow />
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
        <BookNow />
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
        <Image
          src={communityPhoto.src}
          alt={communityPhoto.alt}
          width={communityPhoto.width}
          height={communityPhoto.height}
          className="h-80 w-full rounded-3xl object-cover object-top"
          sizes="(max-width: 768px) 100vw, 720px"
        />
        <Image
          src={techBlackwingPhoto.src}
          alt={techBlackwingPhoto.alt}
          width={techBlackwingPhoto.width}
          height={techBlackwingPhoto.height}
          className="h-80 w-full rounded-3xl object-cover object-top"
          sizes="(max-width: 768px) 100vw, 720px"
        />
        <p>
          {business.founder} founded {business.legalName} in {business.city} in{' '}
          {business.foundedYear}. The technicians, including Connor and Hayden, do the work. BAM is
          mobile only. There is no shop to drop the car at.
        </p>
      </Shell>
    );
  }

  if (path === '/guarantee' || path === '/satisfaction-guarantee') {
    return (
      <Shell title="Satisfaction guarantee" lede={policies.guarantee}>
        <p>
          If anything was missed, contact us within 24 hours of completion. Call{' '}
          <a className="underline" href={`tel:${business.phoneTel}`}>
            {business.phoneDisplay}
          </a>
          , text that same number during business hours, or email{' '}
          <a className="underline" href={`mailto:${business.email}`}>
            {business.email}
          </a>
          .
        </p>
        <BookNow />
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
      <BookNow />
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

function catalogAddon(slug: string) {
  const addon = services.find((service) => service.slug === slug && service.kind === 'addon');
  if (!addon) throw new Error(`Missing catalog add-on ${slug}`);
  return addon;
}

function AddonFacts({ slug }: { slug: string }) {
  const addon = catalogAddon(slug);
  const price = formatPrice(addon.prices.car).replace(/\.00$/, '');
  return (
    <div className={cardClass}>
      <h2 className="font-serif text-2xl uppercase">{addon.name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink/80">{addon.summary}</p>
      <p className="mt-2 text-sm font-semibold">{price}</p>
      <p className="mt-1 text-sm text-ink/70">{addon.durationLabel}</p>
    </div>
  );
}

function SpecialtyBlock({
  id,
  title,
  slug,
}: {
  id: string;
  title: string;
  slug: string;
}) {
  const addon = catalogAddon(slug);
  const price = formatPrice(addon.prices.car).replace(/\.00$/, '');
  return (
    <section id={id} className="mt-6">
      <h2 className="font-serif text-2xl uppercase">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink/80">{addon.summary}</p>
      <p className="mt-1 text-sm font-semibold">
        {addon.name} is {price}.
      </p>
    </section>
  );
}

function InteriorSpecialty() {
  return (
    <div className="mt-8">
      <h2 className="font-serif text-3xl uppercase text-brand">Interior specialty</h2>
      <SpecialtyBlock id="pet-hair" title="Pet Hair Removal" slug="pet-hair" />
      <SpecialtyBlock id="carpet-upholstery" title="Carpet & Upholstery" slug="shampooing" />
      <SpecialtyBlock id="stain-removal" title="Stain Removal" slug="stain-odor" />
      <section id="odor" className="mt-6">
        <h2 className="font-serif text-2xl uppercase">Odor</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">
          {catalogAddon('air-purification').summary}
        </p>
        <p className="mt-1 text-sm font-semibold">
          {catalogAddon('air-purification').name} is{' '}
          {formatPrice(catalogAddon('air-purification').prices.car).replace(/\.00$/, '')}.
        </p>
      </section>
    </div>
  );
}

function ExteriorSpecialty() {
  return (
    <div className="mt-8">
      <h2 className="font-serif text-3xl uppercase text-brand">Exterior specialty</h2>
      <SpecialtyBlock id="headlight-restoration" title="Headlight Restoration" slug="headlight-restoration" />
      <SpecialtyBlock id="ceramic-sealant" title="Ceramic Sealant" slug="ceramic-sealant" />
    </div>
  );
}
