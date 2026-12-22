import { addons, formatPrice, policies, serviceDurationLabel, services } from '@bam/db/catalog';

function catalogService(slug: string) {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Missing catalog service ${slug}`);
  return service;
}

function dollars(cents: number | null): string {
  const formatted = formatPrice(cents);
  return formatted.endsWith('.00') ? formatted.slice(0, -3) : formatted;
}

const essentials = catalogService('essentials');
const deluxe = catalogService('deluxe');
const bamDetail = catalogService('bam-detail');
const essentialsInterior = catalogService('interior');
const petHair = addons.find((item) => item.slug === 'pet-hair');
if (!petHair) throw new Error('Missing catalog add-on pet-hair');

const whichServiceAnswer = `${essentials.name}: ${essentials.summary} ${deluxe.name}: ${deluxe.summary} ${bamDetail.name}: ${bamDetail.summary} Interior-only and exterior-only are there when you do not need both.`;

const durationAnswer = `${essentialsInterior.name} is ${serviceDurationLabel(essentialsInterior.slug)}. ${essentials.name} is ${serviceDurationLabel(essentials.slug)} for a car and ${serviceDurationLabel(essentials.slug, 'suv')} for larger vehicles. ${deluxe.name} is ${serviceDurationLabel(deluxe.slug)}. ${bamDetail.name} is ${serviceDurationLabel(bamDetail.slug)}.`;

const petHairAnswer = `Yes, as an add-on when the cabin needs it. It is not included in ${essentials.name} or ${deluxe.name}. ${petHair.name} is a ${dollars(petHair.prices.car)} upgrade.`;
const stainRemoval = addons.find((item) => item.slug === 'stain-odor');
if (!stainRemoval) throw new Error('Missing catalog add-on stain-odor');

export const faqs: Array<{ question: string; answer: string }> = [
  { question: 'Do I need to be home?', answer: policies.home },
  { question: 'Do I need to provide water or power?', answer: policies.water },
  {
    question: 'How long does it take?',
    answer: durationAnswer,
  },
  {
    question: 'Which service should I book?',
    answer: whichServiceAnswer,
  },
  {
    question: 'What if the weather is bad?',
    answer: `${policies.weather} ${policies.polishWeather}`,
  },
  {
    question: 'Do you remove pet hair?',
    answer: petHairAnswer,
  },
  {
    question: 'What is the deposit?',
    answer: `${policies.deposit} ${policies.payment} ${policies.cancellation}`,
  },
  { question: 'Where do you come?', answer: policies.serviceArea },
  { question: 'How do I pay?', answer: `${policies.deposit} ${policies.payment}` },
  { question: 'Can I buy a gift card?', answer: policies.giftCards },
  { question: 'Do you offer a military or first responder discount?', answer: policies.veterans },
  { question: 'What if I am not happy with the work?', answer: policies.guarantee },
  {
    question: "What if I'm not satisfied with my detail?",
    answer: policies.guarantee,
  },
];

/** Homepage FAQ only. The full list stays on /faq. */
export const homepageFaqs: Array<{
  question: string;
  answer: string;
  linkHref?: string;
  linkLabel?: string;
}> = [
  {
    question: 'Which detailing service should I book?',
    answer: whichServiceAnswer,
  },
  {
    question: 'Do I need to be home or provide anything?',
    answer:
      'You do not need to be home, as long as we can access the vehicle. Leave any instructions for gates, keys, or parking. We bring our own water, power, and equipment. You do not hook up a hose or an outlet.',
  },
  {
    question: 'How long does a detail take?',
    answer: durationAnswer,
  },
  { question: 'What areas do you serve?', answer: policies.serviceArea },
  {
    question: 'What happens if it rains?',
    answer: `${policies.weather} ${policies.polishWeather}`,
  },
  {
    question: 'Is a deposit required to book?',
    answer: `${policies.deposit} ${policies.payment} ${policies.cancellation}`,
  },
  {
    question: 'Do you remove pet hair?',
    answer: petHairAnswer,
  },
];

/** Full Detailing landing page. Answers stay on catalog and policy copy. */
export const fullDetailingFaqs: Array<{ question: string; answer: string }> = [
  {
    question: 'How long does a full detail take?',
    answer: `${essentials.name} is ${serviceDurationLabel(essentials.slug)} for a car and ${serviceDurationLabel(essentials.slug, 'suv')} for larger vehicles. ${deluxe.name} is ${serviceDurationLabel(deluxe.slug)}. ${bamDetail.name} is ${serviceDurationLabel(bamDetail.slug)}.`,
  },
  {
    question: 'What is the difference between Essentials, Deluxe, and BAM Detail?',
    answer: `${essentials.name}: ${essentials.summary} ${deluxe.name}: ${deluxe.summary} ${bamDetail.name}: ${bamDetail.summary}`,
  },
  {
    question: 'Do I need to be home or provide water and power?',
    answer: policies.home,
  },
  {
    question: 'Do you remove pet hair or stains?',
    answer: `${petHairAnswer} ${stainRemoval.name} is a ${dollars(stainRemoval.prices.car)} add-on. ${stainRemoval.summary}`,
  },
  {
    question: 'What are the deposit, cancellation, and weather rules?',
    answer: `${policies.deposit} ${policies.payment} ${policies.cancellation} ${policies.weather}`,
  },
  {
    question: 'What if I am not satisfied?',
    answer: policies.guarantee,
  },
];
