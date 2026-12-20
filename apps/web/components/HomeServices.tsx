import {
  formatPrice,
  lowestPriceCents,
  services,
} from '@bam/db/catalog';

function startingPrice(prices: (typeof services)[number]['prices']): string {
  const cents = lowestPriceCents(prices);
  if (cents === null) return 'Price on request';
  const formatted = formatPrice(cents);
  return formatted.endsWith('.00') ? `From ${formatted.slice(0, -3)}` : `From ${formatted}`;
}

function listed(group: 'full' | 'interior' | 'exterior') {
  return services.filter(
    (service) => service.group === group && service.kind === 'package' && service.bookable,
  );
}

export function HomeServices() {
  const full = listed('full');
  const interior = listed('interior');
  const exterior = listed('exterior');

  return (
    <div className="mt-8 md:mt-12">
      <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
        {full.map((service) => {
          const featured = service.slug === 'deluxe';
          return (
            <li
              key={service.id}
              className={`flex flex-col rounded-3xl bg-paper px-4 py-5 shadow-[0_10px_30px_rgba(32,32,32,0.06)] md:px-5 md:py-6 ${
                featured ? 'border-2 border-pine' : 'border border-line'
              }`}
            >
              <h3 className="font-serif text-2xl uppercase leading-none">{service.name}</h3>
              <p className="mt-4 text-3xl font-semibold">{startingPrice(service.prices)}</p>
              <ul className="mt-4 grid flex-1 gap-2 text-sm leading-relaxed text-ink/80">
                {service.inclusions.slice(0, 5).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a
                data-cta="book-service"
                href={`/book?service=${service.slug}`}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#FFF212] px-5 text-sm font-semibold text-ink"
              >
                Book now
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 text-center md:mt-14">
        <h3 className="font-serif text-2xl uppercase leading-none text-brand md:text-3xl">
          Only need half the detail?
        </h3>
      </div>
      <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-5">
        {[
          { title: 'Interior only', items: interior },
          { title: 'Exterior only', items: exterior },
        ].map((panel) => (
          <section
            key={panel.title}
            className="rounded-3xl border border-line bg-paper px-4 py-5 shadow-[0_10px_30px_rgba(32,32,32,0.06)] md:px-5 md:py-6"
          >
            <h4 className="font-serif text-2xl uppercase leading-none">{panel.title}</h4>
            <ul className="mt-5 grid gap-4">
              {panel.items.map((service) => (
                <li key={service.id} className="flex items-baseline justify-between gap-3 border-t border-line pt-4">
                  <span className="font-semibold">{service.name}</span>
                  <span className="shrink-0 text-sm font-semibold">{startingPrice(service.prices)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
