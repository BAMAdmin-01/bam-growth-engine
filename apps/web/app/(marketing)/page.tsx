import Image from 'next/image';
import {
  activeOffer,
  business,
  formatFromPrice,
  lowestPriceCents,
  packages,
  policies,
  startingAtCents,
} from '@bam/db/catalog';
import { JsonLd } from '@/components/JsonLd';
import { FeaturedReviews, GoogleRatingLink, ReviewQuote } from '@/components/Reviews';
import { TrustStrip } from '@/components/TrustStrip';
import { workPhotos } from '@/content/photos';
import { faqs } from '@/content/faq';
import { reviewLines } from '@bam/db/reviews';
import { faqSchema, localBusiness } from '@/lib/schema';

const full = packages.filter((service) => service.group === 'full');

export default function HomePage() {
  return (
    <main id="content">
      <JsonLd data={localBusiness()} />
      <JsonLd data={faqSchema(faqs)} />

      <section
        data-section="lure"
        className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-8 md:grid-cols-[1.1fr_0.9fr] md:py-14"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">
            {business.city}, {business.region} · we come to you
          </p>
          <h1 className="mt-3 font-serif text-[2.6rem] uppercase leading-[0.95] text-brand sm:text-6xl">
            Shop-clean, in your driveway.
          </h1>
          <p className="mt-4 text-lg font-semibold text-ink">
            {formatFromPrice(startingAtCents)} for an interior refresh. A full detail starts at{' '}
            {formatFromPrice(lowestPriceCents(full[0]!.prices)).replace('From ', '')}.
          </p>
          <p className="mt-3 max-w-md text-base leading-relaxed text-ink/80">
            BAM brings the water, the power, and the products. You keep your day. Founded in{' '}
            {business.foundedYear} by {business.founder} in Central Kentucky.
          </p>
          {activeOffer ? (
            <p className="mt-4 rounded-2xl bg-clay px-4 py-3 text-sm font-semibold text-paper">
              {activeOffer.title}. {activeOffer.detail}
            </p>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              data-cta="book"
              href="/book"
              className="inline-flex min-h-12 items-center rounded-full bg-pine px-6 font-semibold text-paper"
            >
              Book in 60 seconds
            </a>
            <a
              data-cta="call"
              href={`tel:${business.phoneTel}`}
              className="inline-flex min-h-12 items-center rounded-full border border-ink/15 bg-paper px-6 font-semibold"
            >
              Call {business.phoneDisplay}
            </a>
          </div>
          <div className="mt-4">
            <GoogleRatingLink />
          </div>
          <ReviewQuote
            author={reviewLines.easyBooking.author}
            text={reviewLines.easyBooking.text}
          />
          <p className="mt-3 text-sm text-ink/70">
            We bring water and power. The real deposit is 25%, forfeited inside 72 hours. This
            preview charges $1.00 in test mode.
          </p>
        </div>
        <Image
          src="/brand/logo.webp"
          alt="BAM Mobile Detailing logo"
          width={1024}
          height={898}
          priority
          className="mx-auto w-full max-w-sm"
        />
      </section>

      <section data-section="credibility" className="mx-auto max-w-5xl px-4 py-6">
        <h2 className="font-serif text-3xl uppercase text-brand">Why the work holds up</h2>
        <TrustStrip />
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          <li className="rounded-3xl bg-paper p-5">
            <p className="font-semibold">Insured, and local since {business.foundedYear}</p>
            <p className="mt-1 text-sm text-ink/75">
              {business.founder} started {business.legalName} in Central Kentucky. A share of each
              detail supports local charities. {business.carsDetailedLabel} cars detailed.
            </p>
          </li>
          <li className="rounded-3xl bg-paper p-5">
            <p className="font-semibold">IDA-certified technicians</p>
            <p className="mt-1 text-sm text-ink/75">
              The technicians are certified by the International Detailing Association and trained
              in-house. The company itself is not the certified party.
            </p>
          </li>
          <li className="rounded-3xl bg-paper p-5">
            <p className="font-semibold">Self-contained van</p>
            <p className="mt-1 text-sm text-ink/75">{policies.water}</p>
          </li>
        </ul>
      </section>

      <section data-section="social-proof" className="mx-auto max-w-5xl px-4 py-6">
        <h2 className="font-serif text-3xl uppercase text-brand">What customers wrote</h2>
        <GoogleRatingLink />
        <FeaturedReviews limit={3} />
        <p className="mt-4 max-w-2xl text-sm text-ink/75">Photos from BAM’s current site.</p>
        <ul className="mt-4 grid grid-cols-2 gap-3">
          {workPhotos.map((photo) => (
            <li key={photo.src} className="overflow-hidden rounded-2xl bg-paper">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                className="h-48 w-full object-cover"
                sizes="(max-width: 768px) 50vw, 240px"
              />
            </li>
          ))}
        </ul>
      </section>

      <section
        data-section="result"
        className="mx-auto max-w-5xl px-4 py-6"
        aria-labelledby="services-heading"
      >
        <h2 id="services-heading" className="font-serif text-3xl uppercase text-brand">
          Full details
        </h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {full.map((service) => (
            <li key={service.id} className="rounded-3xl border border-line bg-paper p-5">
              <h3 className="font-serif text-2xl uppercase">{service.name}</h3>
              <p className="mt-1 text-lg font-semibold text-clay">
                {formatFromPrice(lowestPriceCents(service.prices))}
              </p>
              <p className="mt-2 text-sm leading-relaxed">{service.result}</p>
              <p className="mt-2 text-sm text-ink/70">{service.durationLabel}</p>
              <a
                data-cta="book-service"
                className="mt-4 inline-flex min-h-11 items-center font-semibold text-brass underline"
                href={`/book?service=${service.slug}`}
              >
                Book in 60 seconds
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section data-section="objection" className="mx-auto max-w-5xl px-4 py-6">
        <h2 className="font-serif text-3xl uppercase text-brand">Before you book</h2>
        <dl className="mt-4 divide-y divide-line rounded-3xl border border-line bg-paper">
          {faqs.slice(0, 6).map((faq) => (
            <div key={faq.question} className="px-5 py-4">
              <dt className="font-semibold">{faq.question}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/75">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section data-section="ease" className="mx-auto max-w-5xl px-4 py-8">
        <h2 className="font-serif text-3xl uppercase text-brand">Three steps, then a window</h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            ['Pick the package', 'The from-price is the car size. Trucks and minivans cost more.'],
            ['Check the ZIP', 'We only hold a time if the ZIP is on the working list.'],
            ['Leave a way to reach you', 'Name, phone, email, and the driveway. That is the form.'],
          ].map(([title, body], index) => (
            <li key={title} className="rounded-3xl bg-ink px-5 py-6 text-paper">
              <p className="text-sm text-sun">0{index + 1}</p>
              <h3 className="mt-2 font-serif text-2xl uppercase">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/85">{body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm">
          <a
            data-cta="text"
            className="font-semibold text-pine underline"
            href={`sms:${business.smsTel}`}
          >
            Text {business.phoneDisplay}
          </a>
        </p>
      </section>
    </main>
  );
}
