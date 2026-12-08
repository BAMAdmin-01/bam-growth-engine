import { policies } from '@bam/db/catalog';

export const faqs: Array<{ question: string; answer: string }> = [
  {
    question: 'Do I need to be home?',
    answer: policies.home,
  },
  {
    question: 'Do I need to provide water or power?',
    answer: policies.water,
  },
  {
    question: 'How long does it take?',
    answer:
      'An interior essentials visit is about 2 hours. A full essentials detail is about 2 hours 40 minutes. Deluxe is about 3 hours. The BAM detail is about 5 hours. A larger vehicle can take longer.',
  },
  {
    question: 'Which service should I book?',
    answer:
      'Essentials is a wash, wax, and a standard interior clean. Deluxe goes deeper inside, with shampoo and heated extraction, and protects the paint with a sealant. It does not include machine polishing. The BAM detail adds that polish. Interior-only and exterior-only are there when you do not need both. Pet hair is an add-on.',
  },
  {
    question: 'What if it rains?',
    answer: policies.rain,
  },
  {
    question: 'Do you remove pet hair?',
    answer:
      'Yes, as an add-on when the cabin needs it. It is not included in Essentials or Deluxe.',
  },
  {
    question: 'What is the deposit?',
    answer: `${policies.deposit} ${policies.cancellation}`,
  },
  {
    question: 'Where do you come?',
    answer:
      'Lexington, and the Central Kentucky cities listed on the service area page. We come to your home or workplace. We will confirm the address before the visit is held.',
  },
  {
    question: 'How do I pay?',
    answer: policies.payment,
  },
  {
    question: 'Can I buy a gift card?',
    answer: policies.giftCards,
  },
];
