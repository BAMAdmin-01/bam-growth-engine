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

function DraftNote() {
  return (
    <p className="rounded-2xl border border-clay/30 bg-paper px-4 py-3 text-sm">
      Draft for review. This is not legal advice and it is not BAM’s live policy. A lawyer still
      needs to read it (D10).
    </p>
  );
}

export function PageView({ path }: { path: string }) {
  const meta = findPath(path);
  if (!meta) notFound();

  if (path === '/services') {
    return (
      <Shell kicker="Services" title={meta.title} lede={meta.description}>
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
          Ceramic coating, paint correction, and fleet work have their own pages and are not in the
          booking list until Bailey confirms them.
        </p>
      </Shell>
    );
  }

  if (path === '/pricing') {
    return (
      <Shell
        kicker="Pricing"
        title="Prices by vehicle size"
        lede="Taken from BAM’s public booking shop. The from-price on other pages is the car size."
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
          {policies.deposit} {policies.travelFee}
        </p>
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
                Book in 60 seconds
              </a>
            </article>
          ))}
        </div>
        {path === '/exterior-detailing' ? (
          <p className="text-sm">
            The current website also lists Exterior Essentials from $149. That package is not in the
            public booking shop and has no size breakdown, so it is not in this form.
          </p>
        ) : null}
        <p className="text-sm">{policies.headliner}</p>
      </Shell>
    );
  }

  if (path === '/ceramic-coating' || path === '/paint-correction') {
    return (
      <Shell kicker="Not confirmed" title={meta.title} lede={meta.description}>
        <p>
          This address is reserved so the site is ready if BAM offers the work. It is not a claim
          that the service is on the menu, and there is no price.
        </p>
        <a className="font-semibold text-pine underline" href="/contact-us">
          Ask the shop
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
                This price is the starting price on the current website. The booking shop does not
                list it by vehicle size, so it is not in the online booking form yet.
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
        <p>
          Tell the shop how many vehicles and where they park. Call {business.phoneDisplay}. The
          form below does not email anyone.
        </p>
        <ContactForm topic="Fleet" />
      </Shell>
    );
  }

  if (path === '/service-areas') {
    return (
      <Shell kicker="Service area" title="Where a visit might happen" lede={meta.description}>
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
          {city.name} is on this preview because the plan for the new site includes a page for it.
          {city.name === 'Frankfort'
            ? ' Frankfort is included only if BAM decides to serve it.'
            : ' The current public site has named some of these towns.'}{' '}
          A weekly route is not confirmed.
        </p>
        <p>{policies.travelFee}</p>
        <a className="font-semibold text-pine underline" href="/book">
          Check a ZIP and see windows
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
      <Shell kicker="Gallery" title="Photos are not here yet" lede={meta.description}>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex aspect-[4/3] items-center justify-center rounded-3xl bg-pine text-paper">
            Before
          </div>
          <div className="flex aspect-[4/3] items-center justify-center rounded-3xl bg-clay text-paper">
            After
          </div>
        </div>
        <p>These blocks are placeholders. They are not photographs of anyone’s car.</p>
      </Shell>
    );
  }

  if (path === '/gift-cards') {
    return (
      <Shell kicker="Gift cards" title="A balance BAM will keep" lede={meta.description}>
        <p>
          Stripe does not sell a gift card of its own. When this is turned on, you will pay with a
          card and BAM will keep the balance. Buying a card is switched off until the rules and
          prices are real.
        </p>
        <p className="font-semibold">No code is for sale on this preview.</p>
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
      <Shell kicker="Contact" title="Talk to the shop" lede={meta.description}>
        <p>
          Phone {business.phoneDisplay}. {business.hours} Email {business.email}.
        </p>
        <ContactForm topic="General" />
      </Shell>
    );
  }

  if (path === '/about') {
    return (
      <Shell kicker="About" title="Bailey’s shop" lede={meta.description}>
        <TrustStrip />
        <div className="mt-4" data-section="social-proof">
          <GoogleRatingLink />
        </div>
        <p>
          Bailey Morgerson owns BAM Mobile Detailing LLC in Lexington. Photos, the longer founder
          story, and community notes are waiting on brand files. This page does not invent them.
        </p>
      </Shell>
    );
  }

  if (path === '/guarantee') {
    return (
      <Shell title="No guarantee is published yet" lede={meta.description}>
        <p>
          When Bailey writes one, it will replace this sentence. Do not treat this page as a
          promise.
        </p>
      </Shell>
    );
  }

  if (path === '/first-responders-veterans') {
    return (
      <Shell title={meta.title} lede={meta.description}>
        <p>
          The current BAM website has mentioned a discount for first responders and veterans. The
          amount is not repeated here, because this preview will not publish an offer that is not
          confirmed.
        </p>
      </Shell>
    );
  }

  if (path === '/referral') {
    return (
      <Shell title={meta.title} lede={meta.description}>
        <p>There is no referral code and no credit amount yet.</p>
      </Shell>
    );
  }

  if (path === '/careers') {
    return (
      <Shell title={meta.title} lede={meta.description}>
        <p>
          There is no application form and no open role listed. Call the shop if you want to ask.
        </p>
      </Shell>
    );
  }

  return (
    <Shell title={meta.title} lede={meta.description}>
      <DraftNote />
      <p>{policies.cancellation}</p>
      <p>{policies.reschedule}</p>
      <p>{policies.late}</p>
      <p>{policies.rain}</p>
      <p>{policies.sameDay}</p>
      {path === '/sms-terms' ? (
        <p>
          The booking form’s text-message checkbox uses placeholder wording marked
          sms-v0-unreviewed. Messages are not sent from this preview.
        </p>
      ) : null}
      {path === '/accessibility' ? (
        <p>
          If a page is hard to use, call {business.phoneDisplay}. This site aims for WCAG 2.2 AA.
          The automated gate is not switched on yet.
        </p>
      ) : null}
      {path === '/privacy-policy' ? (
        <p>
          This staging site stores booking details on the server when you submit them. It does not
          store card numbers. It does not sell a list. A full privacy notice, including Kentucky’s
          consumer privacy law where it applies, still needs a lawyer.
        </p>
      ) : null}
    </Shell>
  );
}
