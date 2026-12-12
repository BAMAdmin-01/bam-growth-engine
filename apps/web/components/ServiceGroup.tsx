import Image from 'next/image';
import {
  formatFromPrice,
  formatPrice,
  lowestPriceCents,
  policies,
  services,
  sizeClasses,
  type ServiceOffer,
} from '@bam/db/catalog';
import { servicePhotos, type SitePhoto } from '@/content/photos';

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
              className="h-56 w-full object-cover"
              sizes="(max-width: 768px) 100vw, 420px"
            />
          </li>
        ))}
      </ul>
      <h2 className="font-serif text-3xl uppercase text-brand">
        Compare {titles[group].toLowerCase()}
      </h2>
      <div className="overflow-x-auto border border-line bg-paper">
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
                <td className="p-3 font-semibold text-clay">
                  {formatFromPrice(lowestPriceCents(service.prices))}
                </td>
                <td className="p-3">{service.durationLabel}</td>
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
      <a
        data-cta="book"
        href="/book"
        className="inline-flex min-h-12 items-center bg-pine px-6 font-semibold text-paper"
      >
        Book online
      </a>
    </div>
  );
}

function ServiceBlock({ service }: { service: ServiceOffer }) {
  const polish = service.slug === 'bam-detail' || service.slug === 'bam-exterior';
  return (
    <article className="border-t-2 border-pine pt-6" data-section="result">
      <h3 className="font-serif text-3xl uppercase leading-none">{service.name}</h3>
      <p className="mt-1 text-lg font-semibold text-clay">
        {formatFromPrice(lowestPriceCents(service.prices))}
      </p>
      <p className="mt-2 text-sm">{service.summary}</p>
      <details className="group mt-3 border-t border-line pt-3">
        <summary className="flex min-h-12 cursor-pointer items-center justify-between font-semibold marker:content-none after:text-pine after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
          What’s included
        </summary>
        <ul className="mt-2 list-disc pl-5 text-sm">
          {service.inclusions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </details>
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
          {service.result} {service.durationLabel}. {policies.home} {policies.water}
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
      <a
        data-cta="book-service"
        data-service={service.slug}
        className="mt-4 inline-flex min-h-12 items-center bg-pine px-5 font-semibold text-paper"
        href={`/book?service=${service.slug}`}
      >
        Book {service.name}
      </a>
    </article>
  );
}
