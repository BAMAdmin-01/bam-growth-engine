import Image from 'next/image';
import { business, policies } from '@bam/db/catalog';
import {
  googleRatingValue,
  googleReviewCountPhrase,
  googleReviewLink,
  homepageReviews,
} from '@bam/db/reviews';
import { AppLink } from '@/components/AppLink';
import { BeforeAfter } from '@/components/BeforeAfter';
import { BookCta } from '@/components/BookCta';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import { ReviewCarousel } from '@/components/ReviewCarousel';
import { SeePricing } from '@/components/SeePricing';
import { ServicePricingBoard } from '@/components/ServicePricingBoard';
import { fullDetailingBeforeAfterPairs } from '@/content/before-after-pairs';
import { fullDetailingFaqs } from '@/content/faq';
import { SitePicture } from '@/components/SitePicture';
import { bamHeroVanPhoto, bmwRedLeatherInteriorPhoto, matWashTablePhoto, vanRearSetupPhoto } from '@/content/photos';
import { ctaClass } from '@/lib/cta-styles';
import { breadcrumb, faqSchema, serviceSchema } from '@/lib/schema';

const heroStats = [
  { value: '100+', label: '5-star Google reviews', href: googleReviewLink },
  { value: '24hr', label: 'Guarantee', href: '/satisfaction-guarantee' },
  { value: 'IDA', label: 'certified & insured' },
] as const;

const differentiators = [
  {
    title: 'We bring water, power, and equipment',
    body: policies.water,
  },
  {
    title: 'You do not need to be home',
    body: policies.home,
  },
  {
    title: '24-hour satisfaction guarantee',
    body: policies.guarantee,
  },
  {
    title: 'Upfront pricing',
    body: 'Pick your vehicle and see the price for Essentials Detail, Deluxe Detail, and BAM Detail before you book.',
  },
] as const;

export function FullDetailingLanding() {
  const title = 'Full detailing';
  const description =
    'Complete interior and exterior mobile detailing at your home or workplace in Lexington and Central Kentucky.';

  return (
    <main id="content">
      <JsonLd data={serviceSchema(title, description, '/car-detailing')} />
      <JsonLd data={breadcrumb('/car-detailing', title)} />
      <JsonLd data={faqSchema(fullDetailingFaqs)} />

      <section data-section="hero" className="bg-cream px-4 pb-5 pt-4 md:pb-12 md:pt-12">
        <div className="mx-auto grid max-w-[1100px] items-center gap-5 md:grid-cols-2 md:gap-10">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-pine sm:text-xs sm:tracking-[0.18em]">
              Full detailing in Lexington & Central Kentucky
            </p>
            <h1 className="mt-2 max-w-3xl font-serif text-[1.85rem] uppercase leading-[0.9] text-brand sm:mt-4 sm:text-5xl sm:leading-[0.92] lg:text-6xl">
              FULL DETAILING THAT COMES TO YOU.
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-snug sm:mt-5 sm:text-lg sm:leading-relaxed">
              Complete interior and exterior mobile detailing at your home or work. We bring water,
              power, and equipment. You don&apos;t need to be home.
            </p>
            <div className="mt-4 grid w-full max-w-md grid-cols-2 gap-2 sm:mt-6 sm:gap-3">
              <BookCta label="Book Now" sectionId="hero" className="w-full px-3" />
              <SeePricing className={`${ctaClass('secondary')} w-full px-3`} />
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
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl uppercase leading-none text-paper sm:text-5xl">
              REAL CARS. REAL RESULTS.
            </h2>
          </div>
          <div id="results" className="mt-6">
            <BeforeAfter pairs={fullDetailingBeforeAfterPairs} tone="dark" />
          </div>
          <div className="mt-6 flex justify-center">
            <BookCta
              label="Get Results Like These"
              sectionId="real_cars_real_results"
              serviceSlug="deluxe"
            />
          </div>
        </div>
      </section>

      <section id="services" data-section="upfront_pricing" className="bg-[#F5F3EC] px-4 py-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <ServicePricingBoard group="full" />
        </div>
      </section>

      <section data-section="professional_detailing" className="bg-cream px-4 py-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl uppercase leading-none text-brand sm:text-5xl">
              WHY CHOOSE BAM.
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:gap-4">
            <SitePicture
              photo={vanRearSetupPhoto}
              className="aspect-[4/5] h-auto w-full rounded-3xl object-cover object-[center_46%] md:aspect-[4/3] md:object-[center_42%]"
              sizes="(max-width: 768px) 50vw, 480px"
            />
            <SitePicture
              photo={matWashTablePhoto}
              className="aspect-[4/5] h-auto w-full rounded-3xl object-cover object-[center_42%] md:aspect-[4/3] md:object-[center_38%]"
              sizes="(max-width: 768px) 50vw, 480px"
            />
          </div>
          <div className="mt-6 grid items-center gap-6 md:mt-8 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-8">
            <Image
              src={bmwRedLeatherInteriorPhoto.src}
              alt={bmwRedLeatherInteriorPhoto.alt}
              width={bmwRedLeatherInteriorPhoto.width}
              height={bmwRedLeatherInteriorPhoto.height}
              data-photo="bmw-red-leather-interior"
              className="mx-auto aspect-[3/4] h-auto w-full max-w-[20rem] rounded-3xl object-cover object-center md:max-w-none"
              sizes="(max-width: 768px) 80vw, 320px"
            />
            <ul className="grid gap-6 sm:grid-cols-2">
              {differentiators.map((item) => (
                <li key={item.title} className="rounded-3xl bg-white px-5 py-5 shadow-[0_12px_28px_rgba(32,32,32,0.08)]">
                  <h3 className="font-serif text-2xl uppercase leading-none text-brand">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 flex justify-center">
            <BookCta label="Book With Confidence" sectionId="professional_detailing" />
          </div>
        </div>
      </section>

      <section id="reviews" data-section="trusted_by_central_kentucky" className="bg-cream px-4 py-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl uppercase leading-none text-brand sm:text-5xl">
              TRUSTED BY CENTRAL KENTUCKY.
            </h2>
          </div>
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

      <section data-section="faq" className="bg-cream px-4 py-8 md:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pine">Good questions</p>
            <h2 className="mt-2 font-serif text-3xl uppercase leading-none text-brand sm:text-5xl">
              Know before you book
            </h2>
          </div>
          <div className="mt-6">
            <FaqAccordion items={fullDetailingFaqs} />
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
