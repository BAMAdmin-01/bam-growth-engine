import { policies } from '@bam/db/catalog';

export const faqs: Array<{ question: string; answer: string }> = [
  {
    question: 'Do I need to provide water or power?',
    answer: policies.water,
  },
  {
    question: 'How long does it take?',
    answer:
      'Essentials interior is about 2 hours. A full Essentials detail is about 2 hours 40 minutes. Deluxe is about 3 hours. The BAM detail is about 5 hours. Larger vehicles can run longer. Those times are on the booking shop.',
  },
  {
    question: 'Do I need to be home?',
    answer: policies.home,
  },
  {
    question: 'How is the price set?',
    answer:
      'The booking shop prices each package by size: car, compact/midsize SUV, truck, large/XL SUV, large/XL truck, and minivan. The “from” price is the car. A truck is not always the same price as an SUV.',
  },
  {
    question: 'What is the deposit and cancellation rule?',
    answer: `${policies.deposit} ${policies.cancellation}`,
  },
  {
    question: 'What if it rains, or something is damaged?',
    answer: `${policies.rain} A damage or satisfaction guarantee is not published on the current site or the booking shop.`,
  },
  {
    question: 'Is this the live BAM website?',
    answer:
      'No. The shop people know today is still at bamdetailingllc.com. This preview uses that site’s menu and asks search engines not to list it.',
  },
  {
    question: 'Can I buy a gift card here?',
    answer:
      'Not on this preview. The booking shop lists a holiday gift-card sale. Buying one stays on that shop until this site is ready to sell stored value.',
  },
];
