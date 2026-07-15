import { Helmet } from 'react-helmet-async';
import { ContactHero } from '@/components/contact/ContactHero';
import { ContactInfo } from '@/components/contact/ContactInfo';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactFAQ, FAQ_DATA } from '@/components/contact/ContactFAQ';
import { SEO } from '@/data/seo';

// Generate FAQ JSON-LD schema
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_DATA.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>{SEO.contact?.title || 'Contact Valarinz Autos — Call, WhatsApp, or Visit'}</title>
        <meta
          name="description"
          content={SEO.contact?.description || 'Get in touch with Valarinz Autos. Call or WhatsApp Val directly.'}
        />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <ContactFAQ />
    </>
  );
};
