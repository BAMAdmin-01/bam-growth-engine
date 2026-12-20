import {
  formatFromPrice,
  lowestPriceCents,
  services,
} from '@bam/db/catalog';

const groups = [
  {
    id: 'full',
    title: 'Full details',
    lede: 'Inside and out, in one visit.',
  },
  {
    id: 'interior',
    title: 'Interior only',
    lede: 'The cabin, when the outside can wait.',
  },
  {
    id: 'exterior',
    title: 'Exterior only',
    lede: 'Wash, protection, and paint care.',
  },
] as const;

export function HomeServices() {
  return (
    <div className="mt-12 grid gap-16">
      {groups.map((group) => {
        const listed = services.filter(
          (service) => service.group === group.id && service.kind === 'package' && service.bookable,
        );
        return (
          <section key={group.id} aria-labelledby={`services-${group.id}`} className="grid gap-6">
            <div className="border-t border-line pt-8">
              <h3
                id={`services-${group.id}`}
                className="font-serif text-3xl uppercase leading-none text-brand"
              >
                {group.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/75">{group.lede}</p>
            </div>
            <ul className="grid gap-5">
              {listed.map((service) => (
                <li
                  key={service.id}
                  className="grid gap-4 rounded-3xl bg-paper px-5 py-6 shadow-[0_10px_30px_rgba(32,32,32,0.06)] md:grid-cols-[1fr_auto] md:items-end md:px-7"
                >
                  <div>
                    <h4 className="font-serif text-2xl uppercase leading-none">{service.name}</h4>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/80">
                      {service.audience}
                    </p>
                    <p className="mt-2 text-sm text-ink/65">{service.durationLabel}</p>
                  </div>
                  <div className="md:text-right">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60">
                      Starting price
                    </p>
                    <p className="mt-1 text-3xl font-semibold">
                      {formatFromPrice(lowestPriceCents(service.prices))}
                    </p>
                    <a
                      data-cta="book-service"
                      href={`/book?service=${service.slug}`}
                      className="mt-3 inline-flex min-h-11 items-center font-semibold text-pine underline"
                    >
                      Book {service.name}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
