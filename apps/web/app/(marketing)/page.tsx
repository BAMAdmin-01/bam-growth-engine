import type { Metadata } from 'next';
import Image from 'next/image';
import { business, policies } from '@bam/db/catalog';
import { JsonLd } from '@/components/JsonLd';
import { BeforeAfter } from '@/components/BeforeAfter';
import { beforeAfterPairs } from '@/content/before-after-pairs';
import { AppLink } from '@/components/AppLink';
import { BookCta } from '@/components/BookCta';
import { ctaClass } from '@/lib/cta-styles';
import { FaqAccordion } from '@/components/FaqAccordion';
import { PricingBoard } from '@/components/PricingBoard';
import { ReviewCarousel } from '@/components/ReviewCarousel';
import { SeePricing } from '@/components/SeePricing';
import { ZipChecker } from '@/components/ZipChecker';
import { SitePicture } from '@/components/SitePicture';
import {
  hellcatWidebodyPhoto,
  matWashTablePhoto,
  vanRearSetupPhoto,
  bamHeroVanPhoto,
} from '@/content/photos';
import { homepageFaqs } from '@/content/faq';
import {
  googleRatingValue,
  googleReviewCountPhrase,
  googleReviewLink,
  homepageReviews,
} from '@bam/db/reviews';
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
  { value: '24hr', label: 'Guarantee', href: '/satisfaction-guarantee' },
  { value: 'IDA', label: 'certified & insured' },
] as const;

const neighborhoodNames = [
  'Chevy Chase',
  'Beaumont',
  'Hamburg',
  'Andover',
  'Hartland',
  'Lansdowne',
  'Palomar',
  'Masterson Station',
  'Kenwick',
  'Ashland Park',
  'Firebrook',
  'Downtown Lexington',
];

const surroundingNames = [
  'Nicholasville',
  'Georgetown',
  'Richmond',
  'Winchester',
  'Versailles',
  'Wilmore',
  'Midway',
  'Paris',
  'Mount Sterling',
];

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  tone = 'light',
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow ? (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.18em] ${
            tone === 'dark' ? 'text-[#FFF212]' : 'text-pine'
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-2 font-serif text-3xl uppercase leading-none sm:text-5xl ${
          tone === 'dark' ? 'text-paper' : 'text-brand'
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-3 text-sm leading-relaxed sm:text-base ${tone === 'dark' ? 'text-paper/85' : 'text-ink/80'}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

function AreaBubbles({ names }: { names: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap justify-center gap-2">
      {names.map((name) => {
        const area = serviceAreaPages.find((page) => page.name === name);
        if (!area) return null;
        return (
          <li key={area.slug}>
            <AppLink
              href={`/service-areas/${area.slug}`}
              data-bam-client-nav="1"
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-paper px-4 text-sm font-semibold text-ink"
            >
              {area.name}
            </AppLink>
          </li>
        );
      })}
    </ul>
  );
}

export default function HomePage() {
  return (
    <main id="content">
      <JsonLd data={localBusiness()} />
      <JsonLd data={faqSchema(homepageFaqs)} />

      <section data-section="hero" className="bg-cream px-4 pb-5 pt-4 md:pb-12 md:pt-12">
        <div className="mx-auto grid max-w-[1100px] items-center gap-5 md:grid-cols-2 md:gap-10">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-pine sm:text-xs sm:tracking-[0.18em]">
            Mobile car detailing in{' '}
            <span className="underline decoration-[#FFF212] decoration-2 underline-offset-4">
              {business.city}, {business.region}
            </span>
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-[1.85rem] uppercase leading-[0.9] text-brand sm:mt-4 sm:text-5xl sm:leading-[0.92] lg:text-6xl">
            DETAILING THAT COMES TO YOU.
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-snug sm:mt-5 sm:text-lg sm:leading-relaxed">
            Book online in minutes. Our trained tech comes to you with water, power, and
            equipment—you don&apos;t even need to be home.
          </p>
          <div className="mt-4 grid w-full max-w-md grid-cols-2 gap-2 sm:mt-6 sm:gap-3">
            <BookCta label="Book Now" sectionId="hero" className="w-full px-3" />
            <SeePricing
              className={`${ctaClass('secondary')} w-full px-3`}
            />
          </div>
          <div className="mt-4 w-full md:hidden">
            <Image
              src={bamHeroVanPhoto.src}
              alt={bamHeroVanPhoto.alt}
              width={bamHeroVanPhoto.width}
              height={bamHeroVanPhoto.height}
              className="aspect-video h-auto w-full rounded-3xl object-cover object-center"
              sizes="100vw"
              priority
            />
          </div>
          <div
            data-section="credibility"
            data-trust="stats"
            className="mt-4 w-full border-t border-ink/15 pt-4"
          >
            <ul className="grid grid-cols-3 gap-x-2 sm:gap-x-4">
              {heroStats.map((stat) => (
                <li key={stat.label} className="text-center">
                  {'href' in stat ? (
                    <a href={stat.href} data-cta="google-reviews" className="block">
                      <span className="block text-xl font-bold leading-none text-ink sm:text-3xl">
                        {stat.value}
                      </span>
                      <span className="mt-1 block text-[11px] font-semibold leading-tight text-ink/80 sm:text-xs">
                        {stat.label}
                      </span>
                    </a>
                  ) : (
                    <>
                      <span className="block text-xl font-bold leading-none text-ink sm:text-3xl">
                        {stat.value}
                      </span>
                      <span className="mt-1 block text-[11px] font-semibold leading-tight text-ink/80 sm:text-xs">
                        {stat.label}
                      </span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
          </div>
          <div className="hidden md:block">
            <Image
              src={bamHeroVanPhoto.src}
              alt={bamHeroVanPhoto.alt}
              width={bamHeroVanPhoto.width}
              height={bamHeroVanPhoto.height}
              className="aspect-[3/2] h-auto w-full rounded-3xl object-cover"
              sizes="(max-width: 1100px) 46vw, 520px"
              priority
            />
          </div>
        </div>
      </section>

      <section data-section="real_cars_real_results" className="bg-pine px-4 py-8 text-paper md:py-16">
        <div className="mx-auto max-w-5xl">
          <SectionHeader tone="dark" title="REAL CARS. REAL RESULTS." />
          <div id="results" className="mt-6">
            <BeforeAfter pairs={beforeAfterPairs} tone="dark" />
          </div>
          <div className="mt-6 flex justify-center">
            <BookCta
              label="Get Results Like These"
              sectionId="real_cars_real_results"
              serviceSlug="interior-deluxe"
            />
          </div>
        </div>
      </section>

      <section id="services" data-section="upfront_pricing" className="bg-[#F5F3EC] px-4 py-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <PricingBoard />
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-ink/70">
            {policies.headliner}
          </p>
        </div>
      </section>

      <section id="reviews" data-section="trusted_by_central_kentucky" className="bg-cream px-4 py-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <SectionHeader title="TRUSTED BY CENTRAL KENTUCKY." />
          <p className="mt-3 text-center text-sm font-semibold text-ink">
            {googleRatingValue.toFixed(1)} · {googleReviewCountPhrase()}
          </p>
          <ReviewCarousel reviews={homepageReviews} />
          <div className="mt-6 flex flex-col items-center gap-3">
            <BookCta label="Book Your Detail" sectionId="trusted_by_central_kentucky" />
            <a
              className="text-sm font-semibold text-pine underline"
              href={googleReviewLink}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="google-reviews"
              data-cta-track="1"
              data-cta-section="trusted_by_central_kentucky"
              data-cta-text="Read All Reviews on Google"
              data-cta-type="text_link"
              data-cta-destination={googleReviewLink}
            >
              Read All Reviews on Google
            </a>
          </div>
        </div>
      </section>

      <section data-section="three_steps" className="bg-pine px-4 py-8 text-paper md:py-16">
        <div className="mx-auto max-w-5xl">
          <SectionHeader tone="dark" title="THREE STEPS. THEN YOUR DAY CONTINUES." />
          <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
            {[
              {
                title: 'BOOK IN MINUTES.',
                body: 'Choose your vehicle, service and appointment time. Reserve with a 25% deposit.',
              },
              {
                title: 'WE COME TO YOU.',
                body: 'Home or work, we bring our own water, power and professional equipment.',
              },
              {
                title: 'ENJOY THE RESULTS.',
                body: 'Walk out to a freshly detailed vehicle—the remaining invoice is sent via text when the job is done.',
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
          <div className="mt-6 flex justify-center">
            <BookCta label="Schedule Your Detail" sectionId="three_steps" />
          </div>
        </div>
      </section>

      <section data-section="professional_detailing" className="bg-cream px-4 py-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <SectionHeader title="PROFESSIONAL DETAILING. WITHOUT THE GUESSWORK." />
          <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-0">
            {[
              {
                title: 'Trained in-house and IDA-certified technicians',
                body: 'The person at your car is IDA-certified and trained in-house.',
                photo: matWashTablePhoto,
                imageClass: 'aspect-[4/5] object-[center_42%] md:aspect-[4/3] md:object-[center_38%]',
              },
              {
                title: 'We bring water, power, and equipment',
                body: 'The van carries water, power, and the equipment.',
                photo: vanRearSetupPhoto,
                imageClass: 'aspect-[4/5] object-[center_46%] md:aspect-[4/3] md:object-[center_42%]',
              },
              {
                title: '24-hour satisfaction guarantee',
                body: policies.guarantee,
                photo: hellcatWidebodyPhoto,
                imageClass: 'aspect-[4/5] object-center md:aspect-[4/3]',
              },
            ].map((item, index) => (
              <article
                key={item.title}
                className={`text-center md:px-6 ${index > 0 ? 'md:border-l md:border-ink/15' : ''}`}
              >
                <SitePicture
                  photo={item.photo}
                  className={`h-auto w-full rounded-3xl object-cover ${item.imageClass}`}
                  sizes="(max-width: 768px) 100vw, 320px"
                />
                <h3 className="mt-5 font-serif text-2xl uppercase leading-none">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">{item.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <BookCta label="Book With Confidence" sectionId="professional_detailing" />
          </div>
        </div>
      </section>

      <section id="service-area" data-section="service_area" className="bg-paper px-4 py-8 md:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <SectionHeader title="CENTRAL KENTUCKY, AT YOUR CURB." />
          <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-pine">
            LEXINGTON NEIGHBORHOODS
          </h3>
          <AreaBubbles names={neighborhoodNames} />
          <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-pine">
            SURROUNDING COMMUNITIES
          </h3>
          <AreaBubbles names={surroundingNames} />
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-ink/80">
            Don&apos;t see your area? We serve additional communities throughout Central Kentucky.
          </p>
          <div id="zip-check" className="mx-auto mt-4 max-w-xl text-left">
            <ZipChecker />
          </div>
          <p className="mt-4 text-center">
            <AppLink
              className="text-sm font-semibold text-pine underline"
              href="/service-area"
              data-bam-client-nav="1"
              data-cta-track="1"
              data-cta-section="service_area"
              data-cta-text="View All Service Areas"
              data-cta-type="text_link"
              data-cta-destination="/service-area"
            >
              View All Service Areas
            </AppLink>
          </p>
        </div>
      </section>

      <section data-section="faq" className="bg-cream px-4 py-8 md:py-16">
        <div className="mx-auto max-w-3xl">
          <SectionHeader eyebrow="Good questions" title="Know before you book" />
          <div className="mt-6">
            <FaqAccordion items={homepageFaqs} />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <BookCta label="Book Now" sectionId="faq" />
            <AppLink
              href="/contact-us"
              data-bam-client-nav="1"
              data-cta-track="1"
              data-cta-section="faq"
              data-cta-text="Contact Us"
              data-cta-type="secondary"
              data-cta-destination="/contact-us"
              className={ctaClass('secondary')}
            >
              Contact Us
            </AppLink>
          </div>
        </div>
      </section>

      <section data-section="final_cta" className="bg-pine px-4 py-10 text-center text-paper md:py-16">
        <h2 className="font-serif text-3xl uppercase leading-none sm:text-5xl">
          A CLEANER CAR. MORE TIME FOR YOU.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-paper/85">
          Choose your service, see your price, and book your mobile detail in minutes. We&apos;ll take
          care of the rest.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-paper/85">24-hour satisfaction guarantee.</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <BookCta label="Book Now" sectionId="final_cta" />
          <a
            data-cta="call"
            href={`tel:${business.phoneTel}`}
            data-cta-track="1"
            data-cta-section="final_cta"
            data-cta-text="Call or Text Us"
            data-cta-type="secondary"
            data-cta-destination={`tel:${business.phoneTel}`}
            className={ctaClass('secondary', 'dark')}
          >
            Call or Text Us
          </a>
        </div>
      </section>
    </main>
  );
}
