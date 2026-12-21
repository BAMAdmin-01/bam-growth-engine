import type { Metadata } from 'next';
import Image from 'next/image';
import { business, policies } from '@bam/db/catalog';
import { JsonLd } from '@/components/JsonLd';
import { ReviewCarousel } from '@/components/ReviewCarousel';
import { BeforeAfter } from '@/components/BeforeAfter';
import { beforeAfterPairs } from '@/content/before-after-pairs';
import { BookNow } from '@/components/BookNow';
import { FaqAccordion } from '@/components/FaqAccordion';
import { PricingBoard } from '@/components/PricingBoard';
import { SeePricing } from '@/components/SeePricing';
import { PhotoCarousel } from '@/components/PhotoCarousel';
import {
  hellcatAndVanPhoto,
  hellcatWidebodyPhoto,
  techBlackwingPhoto,
  visitPhotos,
} from '@/content/photos';
import { faqs } from '@/content/faq';
import { googleReviewCountPhrase, googleReviewLink, homepageReviews } from '@bam/db/reviews';
import { serviceAreaPages } from '@/content/service-area-pages';
import { faqSchema, localBusiness } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Mobile detailing in Lexington, Kentucky',
  description:
    'Mobile car detailing at your home or workplace in Lexington, Kentucky. Book online. We bring water, power, and the equipment.',
  alternates: { canonical: '/' },
};

const heroStats = [
  { value: '100+', label: '5-star Google reviews', href: googleReviewLink },
  { value: 'Pay by text', label: 'Contactless — no need to be home' },
  { value: 'Satisfaction guarantee', label: 'Read the guarantee', href: '/satisfaction-guarantee' },
  { value: 'IDA', label: 'certified & insured' },
] as const;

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
        className={`mt-2 font-serif text-3xl uppercase leading-none sm:mt-3 sm:text-5xl ${
          tone === 'dark' ? 'text-paper' : 'text-brand'
        }`}
      >
        {title}
      </h2>
      <p className={`mt-3 text-sm leading-relaxed sm:mt-4 sm:text-base ${tone === 'dark' ? 'text-paper/85' : 'text-ink/80'}`}>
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

      <section data-section="lure" className="bg-cream px-4 pb-5 pt-4 md:pb-16 md:pt-14">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-pine sm:text-xs sm:tracking-[0.18em]">
            Mobile car detailing in{' '}
            <span className="underline decoration-[#FFF212] decoration-2 underline-offset-4">
              {business.city}, {business.region}
            </span>
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-[1.85rem] uppercase leading-[0.9] text-brand sm:mt-4 sm:text-6xl sm:leading-[0.92]">
            DETAILING THAT COMES TO YOU.
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-snug sm:mt-5 sm:text-lg sm:leading-relaxed">
            Book online in minutes. Our trained tech comes to you with water, power, and
            equipment—you don&apos;t even need to be home.
          </p>
          <div className="mt-4 grid w-full max-w-md grid-cols-2 gap-2 sm:mt-7 sm:gap-3">
            <BookNow tone="yellow" className="w-full px-3" />
            <SeePricing className="inline-flex min-h-12 items-center justify-center rounded-full border border-pine bg-transparent px-3 text-sm font-semibold text-pine" />
          </div>
          <div
            data-section="credibility"
            data-trust="stats"
            className="mt-4 w-full max-w-3xl border-t border-ink/15 pt-4"
          >
            <ul className="grid grid-cols-2 gap-x-3 gap-y-3 sm:grid-cols-4 sm:gap-4">
              {heroStats.map((stat) => (
                <li key={stat.label} className="text-center">
                  {'href' in stat ? (
                    <a href={stat.href} data-cta="google-reviews" className="block">
                      <span className="block text-lg font-bold leading-tight text-ink sm:text-2xl">
                        {stat.value}
                      </span>
                      <span className="mt-1 block text-xs font-semibold leading-tight text-ink/80">
                        {stat.label}
                      </span>
                    </a>
                  ) : (
                    <>
                      <span className="block text-lg font-bold leading-tight text-ink sm:text-2xl">
                        {stat.value}
                      </span>
                      <span className="mt-1 block text-xs font-semibold leading-tight text-ink/80">
                        {stat.label}
                      </span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-pine px-4 py-8 text-paper md:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            tone="dark"
            eyebrow="Results"
            title="Work from real visits"
            subtitle="Drag the slider. Each pair is the same spot, before and after."
          />
          <div id="results" className="mt-6 md:mt-10">
            <BeforeAfter pairs={beforeAfterPairs} tone="dark" />
          </div>
          <div className="mt-8 flex justify-center">
            <BookNow tone="yellow" />
          </div>
        </div>
      </section>

      <section id="services" className="bg-paper px-4 py-10 md:py-24">
        <div className="mx-auto max-w-5xl">
          <PricingBoard />
          <div className="mt-10 flex justify-center">
            <BookNow tone="yellow" />
          </div>
        </div>
      </section>

      <section data-section="ease" className="bg-pine px-4 py-10 text-paper md:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            tone="dark"
            eyebrow="How it works"
            title="Three steps. Then your day continues."
            subtitle="Book online, and we come to your home or workplace."
          />
          <ol className="mt-8 grid gap-6 md:mt-12 md:grid-cols-3 md:gap-8">
            {[
              {
                title: 'Book online.',
                body: 'Start with the ZIP, then the vehicle and the service, then a time. The price is on the screen before you pay the deposit.',
              },
              {
                title: 'We come to you.',
                body: 'Home or work. The van carries water, power, and the equipment, so you do not set anything up.',
              },
              {
                title: 'Enjoy the car.',
                body: 'We finish the service and send the invoice electronically.',
              },
            ].map((step, index) => (
              <li key={step.title} className="text-center">
                <p className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#FFF212] font-serif text-2xl text-ink">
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

      <section data-section="objection" className="bg-cream px-4 py-10 md:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="Why BAM"
            title="The visit should feel the same every time."
            subtitle="Trained technicians, our own equipment, and a guarantee on the work."
          />
          <div className="mt-8 grid gap-6 md:mt-12 md:grid-cols-3 md:gap-0">
            {[
              {
                title: 'Trained in-house and IDA-certified technicians',
                body: 'The person at your car is IDA-certified and trained in-house.',
                photo: techBlackwingPhoto,
                imageClass: 'h-72 object-[center_32%] md:h-60 md:object-[center_38%]',
              },
              {
                title: 'We bring water, power, and equipment',
                body: 'The van carries water, power, and the equipment.',
                photo: hellcatAndVanPhoto,
              },
              {
                title: '24-hour satisfaction guarantee',
                body: policies.guarantee,
                photo: hellcatWidebodyPhoto,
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
                  className={`w-full rounded-3xl object-cover ${
                    'imageClass' in item ? item.imageClass : 'h-52 object-center md:h-60'
                  }`}
                  sizes="(max-width: 768px) 100vw, 320px"
                />
                <h3 className="mt-5 font-serif text-2xl uppercase leading-none">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-section="social-proof" className="bg-paper px-4 py-10 md:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="Reviews"
            title="What customers wrote"
            subtitle={`${googleReviewCountPhrase()}.`}
          />
          <div className="mt-8">
            <ReviewCarousel reviews={homepageReviews} />
          </div>
          <p className="mt-6 text-center">
            <a
              className="text-sm font-semibold text-pine underline"
              href={googleReviewLink}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="google-reviews"
            >
              Read all on Google →
            </a>
          </p>
          <div className="mt-8 flex justify-center">
            <BookNow tone="yellow" />
          </div>
        </div>
      </section>

      <section className="bg-cream px-4 py-10 md:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="From the visits"
            title="Photographs from BAM visits."
            subtitle="Real cars, after the work."
          />
          <div className="mt-10">
            <PhotoCarousel photos={visitPhotos} />
          </div>
        </div>
      </section>

      <section className="bg-paper px-4 py-10 md:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeader
            eyebrow="Good questions"
            title="Know before you book"
            subtitle="Deposit, weather, and what the visit includes."
          />
          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <section className="bg-pine px-4 py-10 text-center text-paper md:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFF212]">
            Questions
          </p>
          <h2 className="mt-3 font-serif text-3xl uppercase leading-none md:text-4xl">
            ANY ADDITIONAL QUESTIONS?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-paper/90">
            <a className="underline" href={`sms:${business.smsTel}`}>
              Text us here during business hours
            </a>{' '}
            or email us at{' '}
            <a className="underline" href={`mailto:${business.email}`}>
              {business.email}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="bg-cream px-4 py-10 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">Service area</p>
          <h2 className="mt-3 font-serif text-3xl uppercase leading-none text-brand md:text-4xl">
            Central Kentucky, at your curb.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/80">{policies.community}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {serviceAreaPages.map((area) => (
              <li key={area.slug}>
                <a
                  href={`/service-areas/${area.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-paper px-4 text-sm font-semibold text-ink"
                >
                  {area.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-pine px-4 py-10 text-center text-paper md:py-20">
        <h2 className="font-serif text-3xl uppercase leading-none sm:text-5xl">Book the visit.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-paper/85">
          {policies.guarantee}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <BookNow tone="yellow" />
          <SeePricing
            label="Get My Price"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-paper px-6 text-sm font-semibold text-paper"
          />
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
