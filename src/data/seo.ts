import type { SEOPage } from '@/types';

interface FAQItem {
  question: string;
  answer: string;
}

interface SEOData {
  home: SEOPage;
  inventory: SEOPage;
  services: SEOPage;
  about: SEOPage;
  contact: SEOPage;
  faq: FAQItem[];
}

export const SEO: SEOData = {
  home: {
    title: 'Valarinz Autos — Trusted Volvo Dealer & Specialist in Lagos, Nigeria',
    description:
      "Lagos's most trusted Volvo specialist. Sales, servicing, and consultancy. 4.9 stars from 24 Google Reviews. Located in Ojodu, Ikeja. Buy with confidence, supported for life.",
  },
  inventory: {
    title: 'Volvo Inventory — Browse Available Models | Valarinz Autos Lagos',
    description:
      'Browse our curated inventory of pre-owned Volvo cars for sale in Lagos. XC90, XC60, S90 and more. Every car inspected by Val. Located in Ojodu, Ikeja.',
  },
  services: {
    title: 'Volvo Services — Sales, Servicing & Consultancy | Valarinz Autos',
    description:
      'Complete Volvo care in Lagos. Expert sales, professional servicing, and free maintenance consultancy. Trusted by 200+ customers. 4.9 stars rated.',
  },
  about: {
    title: "About Valarinz Autos — Lagos's Trusted Volvo Specialist",
    description:
      'Meet Valarinz — the Volvo specialist Lagos trusts. 6 years, 200+ cars, 24 five-star reviews. Built on integrity. Driven by relationships.',
  },
  contact: {
    title: 'Contact Valarinz Autos — Call, WhatsApp, or Visit | Lagos Volvo Specialist',
    description:
      'Get in touch with Valarinz Autos. Call 0704 096 0681 or WhatsApp Val directly. Visit our showroom at 79B Aina Street, Ojodu, Ikeja, Lagos. Open 24 hours Mon-Sat.',
  },
  faq: [
    {
      question: 'Do I need an appointment to visit Valarinz Autos?',
      answer:
        "No appointment needed. Just come to 79B Aina Street, Ojodu during business hours. Val is usually available. A quick call ahead helps, but it's never required.",
    },
    {
      question: 'Does Valarinz Autos buy cars too?',
      answer:
        "Yes — especially Volvos. If you're selling, Val will give you an honest assessment and a fair offer. Reach out on WhatsApp with details and photos.",
    },
    {
      question: 'What documents do I need to buy a car from Valarinz Autos?',
      answer:
        "Valid ID, proof of funds, and you're good. Val handles all the paperwork — vehicle history, change of ownership, receipts. Everything transparent.",
    },
    {
      question: 'Does Valarinz Autos deliver outside Lagos?',
      answer:
        'We can arrange delivery anywhere in Nigeria. Contact Val to discuss logistics and cost.',
    },
    {
      question: 'Can I trade in my current car at Valarinz Autos?',
      answer:
        "Yes — especially if it's a Volvo. Val assesses trade-ins fairly. WhatsApp photos and details to start the conversation.",
    },
    {
      question: 'What warranty does Valarinz Autos offer?',
      answer:
        "Every car sold comes with Val's personal after-sales guarantee. Val stays available for support, advice, and assistance for the life of your ownership.",
    },
    {
      question: 'Where is Valarinz Autos located?',
      answer:
        "79B Aina Street, Ojodu, Ikeja, Lagos. We're open 24 hours Monday-Saturday, and 6AM-4PM on Sundays.",
    },
    {
      question: 'What payment methods does Valarinz Autos accept?',
      answer:
        'Bank transfer is preferred and most common. We can discuss other arrangements. Everything is properly documented with receipts.',
    },
  ],
};
