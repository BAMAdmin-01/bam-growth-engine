import { policies } from '@bam/db/catalog';

export const faqs: Array<{ question: string; answer: string }> = [
  { question: 'Do I need to be home?', answer: policies.home },
  { question: 'Do I need to provide water or power?', answer: policies.water },
  {
    question: 'How long does it take?',
    answer:
      'An interior essentials visit is about 2 hours. A full essentials detail is about 2 hours 40 minutes. Deluxe is about 3 hours. The BAM detail is about 5 hours. A larger vehicle can take longer.',
  },
  {
    question: 'Which service should I book?',
    answer:
      'Essentials is a wash, wax, and a standard interior clean. Deluxe goes deeper inside, with a dry shampoo on cloth seats and carpets, and protects the paint with a sealant. It does not include machine polishing. The BAM detail and BAM exterior add that polish. Interior-only and exterior-only are there when you do not need both. Pet hair is an add-on.',
  },
  {
    question: 'What if the weather is bad?',
    answer: `${policies.weather} ${policies.polishWeather}`,
  },
  {
    question: 'Do you remove pet hair?',
    answer:
      'Yes, as an add-on when the cabin needs it. It is not included in Essentials or Deluxe.',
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
    answer:
      'Essentials is a wash, wax, and a standard interior clean. Deluxe goes deeper inside, with a dry shampoo on cloth seats and carpets, and protects the paint with a sealant. It does not include machine polishing. The BAM detail and BAM exterior add that polish. Interior-only and exterior-only are there when you do not need both. Pet hair is an add-on.',
  },
  {
    question: 'Do I need to be home or provide anything?',
    answer: `${policies.home} ${policies.water}`,
  },
  {
    question: 'How long does a detail take?',
    answer:
      'An interior essentials visit is about 2 hours. A full essentials detail is about 2 hours 40 minutes. Deluxe is about 3 hours. The BAM detail is about 5 hours. A larger vehicle can take longer.',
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
    answer:
      'Yes, as an add-on when the cabin needs it. It is not included in Essentials or Deluxe. Pet Hair Removal is a $50 upgrade.',
  },
];
