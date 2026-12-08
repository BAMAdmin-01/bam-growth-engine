import { business, cityPages, services } from '@bam/db/catalog';
import { DrivewayMark } from '@/components/DrivewayMark';
import { JsonLd } from '@/components/JsonLd';
import { faqs } from '@/content/faq';
import { localBusiness } from '@/lib/schema';

const packages = services.filter((service) => service.kind === 'package');

export default function HomePage() {
  return (
    <main id="content">
      <JsonLd data={localBusiness()} />
      <section className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-10 md:grid-cols-[1.15fr_0.85fr] md:py-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">
            {business.city}, {business.region}
          </p>
          <h1 className="mt-3 font-serif text-[2.7rem] leading-[0.95] text-ink sm:text-6xl">
            Detailing that meets you outside.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/80">
            BAM comes to the driveway. You keep your day. We bring the water, the tools, and a
            careful finish.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="/book"
              className="inline-flex min-h-12 items-center rounded-full bg-pine px-6 font-semibold text-paper"
            >
              Book a visit
            </a>
            <a
              href={`tel:${business.phoneTel}`}
              className="inline-flex min-h-12 items-center rounded-full border border-ink/15 bg-paper px-6 font-semibold"
            >
              Call {business.phoneDisplay}
            </a>
          </div>
          <p className="mt-4 max-w-md text-sm text-ink/70">
            Prices on this preview say Price TBD. That is on purpose. Nothing here is a quote.
          </p>
        </div>
        <DrivewayMark />
      </section>

      <section className="mx-auto max-w-5xl px-4 py-6" aria-labelledby="services-heading">
        <h2 id="services-heading" className="font-serif text-3xl">
          What a visit can cover
        </h2>
        <p className="mt-2 max-w-2xl text-ink/75">
          Three ways to book a one-time visit. The checklists are still being written with Bailey.
        </p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {packages.map((service) => (
            <li key={service.id} className="rounded-3xl border border-line bg-paper p-5">
              <h3 className="font-serif text-2xl">{service.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{service.summary}</p>
              <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-clay">
                Price TBD
              </p>
              <a
                className="mt-4 inline-block text-sm font-semibold text-pine underline"
                href="/book"
              >
                Start a booking
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8" aria-labelledby="how-heading">
        <h2 id="how-heading" className="font-serif text-3xl">
          How a visit works
        </h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            [
              'Pick the work',
              'Choose a package, a vehicle size, and any add-ons you already know you need.',
            ],
            [
              'Check the ZIP',
              'We only hold a window if the ZIP is on the working list. That list is not final.',
            ],
            [
              'Hold a window',
              'A short hold keeps the spot while you leave your details and a test deposit.',
            ],
          ].map(([title, body], index) => (
            <li key={title} className="rounded-3xl bg-pine px-5 py-6 text-paper">
              <p className="text-sm text-paper/70">0{index + 1}</p>
              <h3 className="mt-2 font-serif text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/85">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-6" aria-labelledby="area-heading">
        <h2 id="area-heading" className="font-serif text-3xl">
          Around Lexington
        </h2>
        <p className="mt-2 max-w-2xl text-ink/75">
          These city pages are ready for copy. They are not a promise that a van rolls there every
          week.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {cityPages.map((city) => (
            <li key={city.slug}>
              <a
                className="inline-flex min-h-11 items-center rounded-full border border-line bg-paper px-4 text-sm"
                href={`/service-areas/${city.slug}`}
              >
                {city.name}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="font-serif text-3xl">
          Questions, answered plainly
        </h2>
        <dl className="mt-4 divide-y divide-line rounded-3xl border border-line bg-paper">
          {faqs.slice(0, 4).map((faq) => (
            <div key={faq.question} className="px-5 py-4">
              <dt className="font-semibold">{faq.question}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/75">{faq.answer}</dd>
            </div>
          ))}
        </dl>
        <a className="mt-4 inline-block font-semibold text-pine underline" href="/faq">
          All questions
        </a>
      </section>
    </main>
  );
}
