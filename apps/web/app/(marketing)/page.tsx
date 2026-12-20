import type { Metadata } from 'next';
import Image from 'next/image';
import { business, formatPrice, lowestPriceCents, policies, services } from '@bam/db/catalog';
import { JsonLd } from '@/components/JsonLd';
import { FeaturedReviews } from '@/components/Reviews';
import { TrustStrip } from '@/components/TrustStrip';
import { BeforeAfter } from '@/components/BeforeAfter';
import { beforeAfterPairs } from '@/content/before-after-pairs';
import { BookNow } from '@/components/BookNow';
import { FaqAccordion } from '@/components/FaqAccordion';
import { HomeServices } from '@/components/HomeServices';
import { PhotoCarousel } from '@/components/PhotoCarousel';
import {
  bmwProfilePhoto,
  camryCockpitPhoto,
  exteriorVwPhoto,
  heroPhoto,
  interiorRoguePhoto,
  landCruiserPhoto,
  rav4Photo,
  runnerVanPhoto,
  tacomaPhoto,
  teamPortrait,
} from '@/content/photos';
import { faqs } from '@/content/faq';
import { googleReviewCountLabel, googleReviewLink } from '@bam/db/reviews';
import { faqSchema, localBusiness } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Mobile detailing in Lexington, Kentucky',
  description:
    'Mobile car detailing at your home or workplace in Lexington, Kentucky. Book online. We bring water, power, and the equipment.',
  alternates: { canonical: '/' },
};

const detailPhotos = [
  landCruiserPhoto,
  bmwProfilePhoto,
  camryCockpitPhoto,
  rav4Photo,
  tacomaPhoto,
  exteriorVwPhoto,
  interiorRoguePhoto,
];

const essentials = services.find((service) => service.slug === 'essentials');
const fullDetailFrom = (() => {
  const cents = essentials ? lowestPriceCents(essentials.prices) : null;
  if (cents === null) return 'Full details from $249';
  const price = formatPrice(cents);
  return `Full details from ${price.endsWith('.00') ? price.slice(0, -3) : price}`;
})();

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  tone = 'light',
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p
        className={`text-xs font-semibold uppercase tracking-[0.18em] ${
          tone === 'dark' ? 'text-[#FFF212]' : 'text-pine'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-serif text-4xl uppercase leading-none sm:text-5xl ${
          tone === 'dark' ? 'text-paper' : 'text-brand'
        }`}
      >
        {title}
      </h2>
      <p className={`mt-4 text-base leading-relaxed ${tone === 'dark' ? 'text-paper/85' : 'text-ink/80'}`}>
        {subtitle}
      </p>
    </div>
  );
}

export default function HomePage() {
  return (
    <main id="content">
      <JsonLd data={localBusiness()} />
      <JsonLd data={faqSchema(faqs)} />

      <section data-section="lure" className="bg-cream px-4 pb-32 pt-8 md:pb-20 md:pt-16">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">
            Mobile car detailing in {business.city}, {business.region}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-[2.15rem] uppercase leading-[0.92] text-brand sm:mt-4 sm:text-6xl">
            A clean car. Without changing your plans.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            Professional mobile detailing at your home or workplace. We bring the water, the power,
            and the equipment.
          </p>
          <div className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
            <BookNow tone="yellow" className="w-full sm:w-auto" />
            <p className="text-sm font-semibold">{fullDetailFrom}</p>
          </div>
          <div className="mt-6">
            <TrustStrip plain />
          </div>
          <figure className="mt-10 w-full">
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              width={heroPhoto.width}
              height={heroPhoto.height}
              priority
              className="h-72 w-full rounded-3xl object-cover shadow-[0_10px_30px_rgba(32,32,32,0.06)] sm:h-[28rem]"
              sizes="(max-width: 1100px) 100vw, 1100px"
            />
          </figure>
          <p className="mt-5 scroll-mb-28 text-sm font-semibold md:scroll-mb-0">
            <a className="underline" href={googleReviewLink} data-cta="google-reviews">
              {googleReviewCountLabel} Google reviews
            </a>
          </p>
        </div>
      </section>

      <section className="bg-pine px-4 py-16 text-paper md:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            tone="dark"
            eyebrow="Results"
            title="Work from real visits"
            subtitle="Drag the slider. Each pair is the same spot, before and after."
          />
          <div id="results" className="mt-10">
            <BeforeAfter pairs={beforeAfterPairs} tone="dark" />
          </div>
          <div className="mt-8 flex justify-center">
            <BookNow tone="yellow" />
          </div>
        </div>
      </section>

      <section id="services" className="bg-paper px-4 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="Services"
            title="Full details, with a clear starting price."
            subtitle="The starting price is the car rate. You choose the vehicle when you book."
          />
          <HomeServices />
          <div className="mt-10 flex justify-center">
            <BookNow tone="yellow" />
          </div>
        </div>
      </section>

      <section data-section="ease" className="bg-pine px-4 py-16 text-paper md:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            tone="dark"
            eyebrow="How it works"
            title="Three steps. Then your day continues."
            subtitle="Book online, and we come to your home or workplace."
          />
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                title: 'Book online.',
                body: 'Start with the ZIP, then the vehicle and the service, then a time. The price is on the screen before you pay the deposit.',
                photo: rav4Photo,
              },
              {
                title: 'We come to you.',
                body: 'Home or work. The van carries water, power, and the equipment, so you do not set anything up.',
                photo: runnerVanPhoto,
              },
              {
                title: 'Enjoy the car.',
                body: 'We finish the service and send the invoice electronically.',
                photo: bmwProfilePhoto,
              },
            ].map((step, index) => (
              <li key={step.title} className="text-center">
                <Image
                  src={step.photo.src}
                  alt={step.photo.alt}
                  width={step.photo.width}
                  height={step.photo.height}
                  className="h-48 w-full rounded-3xl object-cover"
                  sizes="(max-width: 768px) 100vw, 320px"
                />
                <p className="mx-auto mt-5 grid h-12 w-12 place-items-center rounded-full bg-[#FFF212] font-serif text-2xl text-ink">
                  {index + 1}
                </p>
                <h3 className="mt-4 font-serif text-2xl uppercase">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/85">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-paper/85">
            {policies.home}
          </p>
          <div className="mt-8 flex justify-center">
            <BookNow tone="yellow" />
          </div>
        </div>
      </section>

      <section data-section="objection" className="bg-cream px-4 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="Why BAM"
            title="The visit should feel the same every time."
            subtitle="Trained technicians, our own equipment, and a guarantee on the work."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-0">
            {[
              {
                title: 'Trained in-house and IDA-certified technicians',
                body: 'The person at your car is IDA-certified and trained in-house.',
                photo: teamPortrait,
              },
              {
                title: 'We bring water, power, and equipment',
                body: 'The van carries water, power, and the equipment.',
                photo: runnerVanPhoto,
              },
              {
                title: '24-hour satisfaction guarantee',
                body: policies.guarantee,
                photo: tacomaPhoto,
              },
            ].map((item, index) => (
              <article
                key={item.title}
                className={`text-center md:px-6 ${index > 0 ? 'md:border-l md:border-ink/15' : ''}`}
              >
                <Image
                  src={item.photo.src}
                  alt={item.photo.alt}
                  width={item.photo.width}
                  height={item.photo.height}
                  className="h-52 w-full rounded-3xl object-cover"
                  sizes="(max-width: 768px) 100vw, 320px"
                />
                <h3 className="mt-5 font-serif text-2xl uppercase leading-none">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-section="social-proof" className="bg-paper px-4 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="Reviews"
            title="What customers wrote"
            subtitle={`${googleReviewCountLabel} Google reviews.`}
          />
          <div className="mx-auto mt-8 max-w-3xl">
            <FeaturedReviews limit={3} />
          </div>
          <div className="mt-8 flex justify-center">
            <BookNow tone="yellow" />
          </div>
        </div>
      </section>

      <section className="bg-cream px-4 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="From the visits"
            title="Photographs from BAM visits."
            subtitle="Real cars, after the work."
          />
          <div className="mt-10">
            <PhotoCarousel photos={detailPhotos} />
          </div>
        </div>
      </section>

      <section className="bg-paper px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeader
            eyebrow="Questions"
            title="Answers before you book."
            subtitle="Deposit, weather, and what the visit includes."
          />
          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <section className="bg-cream px-4 py-16 md:py-24">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">The crew</p>
            <h2 className="mt-3 font-serif text-4xl uppercase leading-none text-brand">
              The people at your car.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/80">
              {business.founder} founded {business.legalName} in {business.city} in{' '}
              {business.foundedYear}. Connor, Hayden, and the technicians who come after them are the
              people who do the work.
            </p>
            <Image
              src={teamPortrait.src}
              alt={teamPortrait.alt}
              width={teamPortrait.width}
              height={teamPortrait.height}
              className="mt-6 h-80 w-full rounded-3xl object-cover object-top"
              sizes="(max-width: 768px) 100vw, 480px"
            />
          </div>
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">Service area</p>
            <h2 className="mt-3 font-serif text-4xl uppercase leading-none text-brand">
              Central Kentucky, at your curb.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/80">{policies.community}</p>
          </div>
        </div>
      </section>

      <section className="bg-pine px-4 py-16 text-center text-paper md:py-20">
        <h2 className="font-serif text-4xl uppercase leading-none sm:text-5xl">Book the visit.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-paper/85">
          {policies.guarantee}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <BookNow tone="yellow" />
          <a
            data-cta="call"
            href={`tel:${business.phoneTel}`}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-paper px-6 text-sm font-semibold text-paper"
          >
            Call {business.phoneDisplay}
          </a>
        </div>
      </section>
    </main>
  );
}
