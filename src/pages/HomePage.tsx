import { Helmet } from 'react-helmet-async';
import { HeroSection } from '@/components/home/HeroSection';
import { TrustBar } from '@/components/home/TrustBar';
import { FeaturedInventory } from '@/components/home/FeaturedInventory';
import { WhyValarinz } from '@/components/home/WhyValarinz';
import { ServicesSection } from '@/components/home/ServicesSection';
import { StatsBand } from '@/components/home/StatsBand';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { LocationSection } from '@/components/home/LocationSection';
import { FinalCTA } from '@/components/home/FinalCTA';
import { SEO } from '@/data/seo';

export const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>{SEO.home.title}</title>
        <meta name="description" content={SEO.home.description} />
      </Helmet>
      <HeroSection />
      <TrustBar />
      <FeaturedInventory />
      <WhyValarinz />
      <ServicesSection />
      <StatsBand />
      <TestimonialsSection />
      <LocationSection />
      <FinalCTA />
    </>
  );
};
