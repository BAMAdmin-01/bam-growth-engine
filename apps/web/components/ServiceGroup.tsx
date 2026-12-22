import Image from 'next/image';
import {
  formatFromPrice,
  formatPrice,
  lowestPriceCents,
  policies,
  services,
  serviceDurationLabel,
  sizeClasses,
  type ServiceOffer,
} from '@bam/db/catalog';
import { servicePhotos, type SitePhoto } from '@/content/photos';
import { BookNow } from './BookNow';
import { cardClass, pillClass } from './design';

const titles = {
  full: 'Full detailing',
  interior: 'Interior detailing',
  exterior: 'Exterior detailing',
} as const;

export function ServiceGroup({ group }: { group: 'full' | 'interior' | 'exterior' }) {
  const listed = services.filter(
    (service) => service.group === group && service.kind === 'package',
  );
  const photos: readonly SitePhoto[] = servicePhotos[group];
  return (
    <div data-section="service" data-service={group}>
      <ul className="grid gap-3 sm:grid-cols-2">
        {photos.map((photo) => (
          <li key={photo.src}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              className={`w-full rounded-3xl object-cover shadow-[0_10px_30px_rgba(32,32,32,0.06)] ${
                photo.height > photo.width ? 'h-72' : 'h-56'
              }`}
              sizes="(max-width: 768px) 100vw, 420px"
            />
          </li>
        ))}
      </ul>
      <h2 className="font-serif text-3xl uppercase text-brand">
        Compare {titles[group].toLowerCase()}
      </h2>
      <div className={`${cardClass} overflow-x-auto`}>
        <table className="w-full min-w-[28rem] text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              <th className="p-3">Service</th>
              <th className="p-3">From</th>
              <th className="p-3">Time</th>
              <th className="p-3">Best for</th>
            </tr>
          </thead>
          <tbody>
            {listed.map((service) => (
              <tr key={service.id} className="border-b border-line last:border-0">
                <th className="p-3 font-medium">{service.name}</th>
                <td className="p-3 font-semibold">
                  {formatFromPrice(lowestPriceCents(service.prices))}
                </td>
                <td className="p-3">{serviceDurationLabel(service.slug)}</td>
                <td className="p-3">{service.audience}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-4">
        {listed.map((service) => (
          <ServiceBlock key={service.id} service={service} />
        ))}
      </div>
      <p className="text-sm">{policies.deposit}</p>
      <p className="text-sm">{policies.payment}</p>
      <p className="text-sm">{policies.guarantee}</p>
      <p className="text-sm">{policies.veterans}</p>
      {group !== 'interior' ? <p className="text-sm">{policies.polishWeather}</p> : null}
      <BookNow />
    </div>
  );
}

function ServiceBlock({ service }: { service: ServiceOffer }) {
  const polish = service.slug === 'bam-detail' || service.slug === 'bam-exterior';
  return (
    <article className={cardClass} data-section="result">
      <h3 className="font-serif text-3xl uppercase leading-none">{service.name}</h3>
      <p className="mt-2 text-lg font-semibold">
        {formatFromPrice(lowestPriceCents(service.prices))}
      </p>
      <p className="mt-1 text-sm">
        {serviceDurationLabel(service.slug)} · We come to you
      </p>
      <p className="mt-2 text-sm">{service.summary}</p>
      <ul className="mt-4 grid gap-2 text-sm">
        {service.inclusions.map((item) => (
          <li key={item} className="flex gap-2">
            <span
              className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-pine text-xs text-paper"
              aria-hidden="true"
            >
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>
      <details className="group border-t border-line">
        <summary className="flex min-h-12 cursor-pointer items-center justify-between font-semibold marker:content-none after:text-pine after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
          Best for
        </summary>
        <p className="mt-1 text-sm">{service.audience}</p>
      </details>
      <details className="group border-t border-line">
        <summary className="flex min-h-12 cursor-pointer items-center justify-between font-semibold marker:content-none after:text-pine after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
          How it works
        </summary>
        <p className="mt-1 text-sm">
          {service.result} {serviceDurationLabel(service.slug)}. {policies.home} {policies.water}
          {polish ? ` ${policies.polishWeather}` : ''}
        </p>
      </details>
      <details className="group border-t border-line">
        <summary className="flex min-h-12 cursor-pointer items-center justify-between font-semibold marker:content-none after:text-pine after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
          Price by vehicle
        </summary>
        <table className="mt-2 w-full text-left text-sm">
          <tbody>
            {sizeClasses.map((size) => (
              <tr key={size.id} className="border-t border-line">
                <th className="py-2 pr-3 font-medium">{size.name}</th>
                <td className="py-2">{formatPrice(service.prices[size.id])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <p className="mt-3 text-sm text-ink/70">{policies.headliner}</p>
      <a
        data-cta="book-service"
        data-service={service.slug}
        className={`${pillClass} mt-4`}
        href={`/book?service=${service.slug}`}
      >
        Book {service.name}
      </a>
    </article>
  );
}
