import { describe, expect, it } from 'vitest';
import { serviceStepLayout, servicesInStepOrder } from './service-step';

describe('service step layout', () => {
  const services = [
    { slug: 'bam-exterior', name: 'BAM Exterior' },
    { slug: 'deluxe', name: 'Deluxe Detail' },
    { slug: 'interior-deluxe', name: 'Deluxe Interior' },
    { slug: 'exterior', name: 'Deluxe Exterior' },
    { slug: 'bam-detail', name: 'BAM Detail' },
    { slug: 'interior', name: 'Essentials Interior' },
    { slug: 'essentials', name: 'Essentials Detail' },
  ];

  it('lists three full details, then two interior and two exterior services', () => {
    expect(
      servicesInStepOrder(services, serviceStepLayout.full).map((service) => service.name),
    ).toEqual(['Essentials Detail', 'Deluxe Detail', 'BAM Detail']);
    expect(
      servicesInStepOrder(services, serviceStepLayout.interior).map((service) => service.name),
    ).toEqual(['Essentials Interior', 'Deluxe Interior']);
    expect(
      servicesInStepOrder(services, serviceStepLayout.exterior).map((service) => service.name),
    ).toEqual(['Deluxe Exterior', 'BAM Exterior']);
  });
});
