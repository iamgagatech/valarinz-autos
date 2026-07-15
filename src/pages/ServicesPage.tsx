import { Helmet } from 'react-helmet-async';
import { ServicesHero } from '@/components/services/ServicesHero';
import { ServiceDetailCard } from '@/components/services/ServiceDetailCard';
import { ProcessSteps } from '@/components/services/ProcessSteps';
import { ServiceFAQ } from '@/components/services/ServiceFAQ';
import { FinalCTA } from '@/components/home/FinalCTA';
import { SERVICES } from '@/data/services';
import { SEO } from '@/data/seo';

export const ServicesPage = () => {
  return (
    <>
      <Helmet>
        <title>{SEO.services?.title || 'Volvo Services — Valarinz Autos'}</title>
        <meta
          name="description"
          content={SEO.services?.description || 'Complete Volvo care in Lagos. Expert sales, servicing, and consultancy.'}
        />
      </Helmet>

      <ServicesHero />

      {SERVICES.map((service, index) => (
        <ServiceDetailCard key={service.id} service={service} index={index} />
      ))}

      <ProcessSteps />
      <ServiceFAQ />
      <FinalCTA />
    </>
  );
};
