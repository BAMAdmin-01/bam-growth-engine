import type { Metadata } from 'next';
import Image from 'next/image';
import { business, policies } from '@bam/db/catalog';
import { JsonLd } from '@/components/JsonLd';
import { FeaturedReviews, GoogleRatingLink, ReviewQuote } from '@/components/Reviews';
import { ServiceSelector } from '@/components/ServiceSelector';
import { TrustStrip } from '@/components/TrustStrip';
import { BeforeAfter } from '@/components/BeforeAfter';
import {
  communityPhoto,
  comparisons,
  heroPhoto,
  runnerVanPhoto,
  teamPortrait,
  vanEquipmentPhoto,
} from '@/content/photos';
import { faqs } from '@/content/faq';
import { reviewLines } from '@bam/db/reviews';
import { faqSchema, localBusiness } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Mobile detailing in Lexington, Kentucky',
  description:
    'Mobile car detailing at your home or workplace in Lexington, Kentucky. Book online. We bring water, power, and the equipment.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <main id="content">
      <JsonLd data={localBusiness()} />
      <JsonLd data={faqSchema(faqs)} />

      <section
        data-section="lure"
        className="mx-auto grid max-w-5xl items-end gap-10 px-4 py-12 md:grid-cols-[1.15fr_0.85fr] md:py-20"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">
            Mobile car detailing in {business.city}, {business.region}
          </p>
          <h1 className="mt-3 max-w-xl font-serif text-[2.7rem] uppercase leading-[0.92] text-brand sm:text-6xl">
            A clean car. Without changing your plans.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed">
            Professional mobile detailing at your home or workplace. We bring the water, the power,
            and the equipment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              data-cta="book"
              href="/book"
              className="inline-flex min-h-12 items-center bg-pine px-6 font-semibold text-paper"
            >
              Book online
            </a>
            <a
              data-cta="pricing"
              href="#services"
              className="inline-flex min-h-12 items-center border border-ink/20 bg-paper px-6 font-semibold"
            >
              See pricing
            </a>
          </div>
          <div className="mt-8 max-w-md">
            <GoogleRatingLink />
            <ReviewQuote
              author={reviewLines.easyBooking.author}
              text={reviewLines.easyBooking.text}
            />
          </div>
        </div>
        {heroPhoto ? (
          <figure>
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              width={heroPhoto.width}
              height={heroPhoto.height}
              priority
              className="h-80 w-full object-cover md:h-[28rem]"
              sizes="(max-width: 768px) 100vw, 420px"
            />
            <figcaption className="mt-2 text-xs text-ink/60">{heroPhoto.alt}</figcaption>
          </figure>
        ) : null}
      </section>

      <section data-section="credibility" className="border-y border-line bg-paper">
        <div className="mx-auto max-w-5xl px-4 py-8">
          <TrustStrip />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed">{policies.guarantee}</p>
        </div>
      </section>

      <section data-section="ease" className="mx-auto max-w-5xl px-4 py-16 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">How it works</p>
        <h2 className="mt-3 max-w-xl font-serif text-4xl uppercase leading-none text-brand">
          Three steps. Then your day continues.
        </h2>
        <ol className="mt-10 divide-y divide-line border-y border-line md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            [
              'Book online.',
              'Start with the ZIP, then the vehicle and the service, then a time. The price is on the screen before you pay the deposit.',
            ],
            [
              'We come to you.',
              'Home or work. The van carries water, power, and the equipment, so you do not set anything up.',
            ],
            ['Enjoy the car.', 'We finish the service and send the invoice electronically.'],
          ].map(([title, body], index) => (
            <li key={title} className="py-6 md:px-6 md:first:pl-0">
              <p className="font-serif text-5xl leading-none text-pine">0{index + 1}</p>
              <h3 className="mt-2 font-serif text-2xl uppercase">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">{body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed">{policies.home}</p>
      </section>

      <section id="services" className="mx-auto max-w-5xl px-4 py-16 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">Services</p>
        <h2 className="mt-3 max-w-2xl font-serif text-4xl uppercase leading-none text-brand">
          Pick the vehicle. See the price.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/80">
          Full, interior, or exterior. Each service says who it is for and what is included. Machine
          polishing is only on the BAM service.
        </p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
          <a className="text-pine underline" href="/car-detailing">
            Full detailing
          </a>
          <a className="text-pine underline" href="/interior-detailing">
            Interior detailing
          </a>
          <a className="text-pine underline" href="/exterior-detailing">
            Exterior detailing
          </a>
          <a className="text-pine underline" href="/maintenance-detailing">
            Maintenance
          </a>
          <a className="text-pine underline" href="/gift-cards">
            Gift cards
          </a>
        </p>
        <div className="mt-8">
          <ServiceSelector />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">Results</p>
        <h2 className="mt-3 font-serif text-4xl uppercase leading-none text-brand">
          Work from real visits
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/75">
          Drag the slider. Each pair is the same spot, before and after.
        </p>
        <div id="results" className="mt-8">
          <BeforeAfter pairs={comparisons} />
        </div>
      </section>

      <section data-section="objection" className="bg-ink text-paper">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sun">Why BAM</p>
          <h2 className="mt-3 max-w-xl font-serif text-4xl uppercase leading-none">
            The visit should feel the same every time.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Image
              src={vanEquipmentPhoto.src}
              alt={vanEquipmentPhoto.alt}
              width={vanEquipmentPhoto.width}
              height={vanEquipmentPhoto.height}
              className="h-80 w-full object-cover"
              sizes="(max-width: 768px) 100vw, 480px"
            />
            <Image
              src={runnerVanPhoto.src}
              alt={runnerVanPhoto.alt}
              width={runnerVanPhoto.width}
              height={runnerVanPhoto.height}
              className="h-80 w-full object-cover"
              sizes="(max-width: 768px) 100vw, 480px"
            />
          </div>
          <dl className="mt-10 grid gap-8 md:grid-cols-2">
            {[
              [
                'Trained technicians',
                'The person at your car is IDA-certified and trained in-house.',
              ],
              [
                'We come to you',
                'Home or work. You do not drive anywhere or give up the afternoon.',
              ],
              [
                'A price you can see',
                'The number follows the vehicle size. It is on the page before you book.',
              ],
              [
                'Clear communication',
                'You know who is coming, what was booked, and when the invoice arrives.',
              ],
              ['Equipment on the van', 'Water, power, and the products ride with the technician.'],
              [
                'Locally owned',
                'BAM Mobile Detailing LLC is a Lexington company, built for more than one van.',
              ],
            ].map(([title, body]) => (
              <div key={title}>
                <dt className="font-serif text-2xl uppercase">{title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-paper/80">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section data-section="social-proof" className="mx-auto max-w-5xl px-4 py-16 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">Reviews</p>
        <h2 className="mt-3 font-serif text-4xl uppercase leading-none text-brand">
          What customers wrote
        </h2>
        <div className="mt-4">
          <GoogleRatingLink />
        </div>
        <FeaturedReviews limit={3} />
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">The crew</p>
          <h2 className="mt-3 font-serif text-4xl uppercase leading-none text-brand">
            A company, not one person’s side job.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/80">
            {business.founder} founded {business.legalName} in {business.city} in{' '}
            {business.foundedYear}. Connor, Hayden, and the technicians who come after them are the
            people who do the work. The standard stays with the company when the schedule grows.
          </p>
          <Image
            src={teamPortrait.src}
            alt={teamPortrait.alt}
            width={teamPortrait.width}
            height={teamPortrait.height}
            className="mt-6 h-96 w-full object-cover object-top"
            sizes="(max-width: 768px) 100vw, 480px"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">Lexington</p>
          <h2 className="mt-3 font-serif text-4xl uppercase leading-none text-brand">
            Central Kentucky, at your curb.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/80">{policies.community}</p>
          <Image
            src={communityPhoto.src}
            alt={communityPhoto.alt}
            width={communityPhoto.width}
            height={communityPhoto.height}
            className="mt-6 h-96 w-full object-cover object-top"
            sizes="(max-width: 768px) 100vw, 480px"
          />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 md:py-24">
        <h2 className="font-serif text-4xl uppercase leading-none text-brand">Questions</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <div key={faq.question} className="py-5">
              <dt className="font-semibold">{faq.question}</dt>
              <dd className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/80">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20">
        <h2 className="font-serif text-4xl uppercase leading-none text-brand">Book the visit.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed">{policies.guarantee}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            data-cta="book"
            href="/book"
            className="inline-flex min-h-12 items-center bg-pine px-6 font-semibold text-paper"
          >
            Book online
          </a>
          <a
            data-cta="call"
            href={`tel:${business.phoneTel}`}
            className="inline-flex min-h-12 items-center border border-ink/20 bg-paper px-6 font-semibold"
          >
            Call {business.phoneDisplay}
          </a>
          <a
            data-cta="text"
            href={`sms:${business.smsTel}`}
            className="inline-flex min-h-12 items-center px-2 font-semibold text-pine underline"
          >
            Text {business.phoneDisplay}
          </a>
        </div>
      </section>
    </main>
  );
}
