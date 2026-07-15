import { Helmet } from 'react-helmet-async';
import { AboutHero } from '@/components/about/AboutHero';
import { OwnerStory } from '@/components/about/OwnerStory';
import { ValuesGrid } from '@/components/about/ValuesGrid';
import { StatsBand } from '@/components/home/StatsBand';
import { Timeline } from '@/components/about/Timeline';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { AboutCTA } from '@/components/about/AboutCTA';
import { SEO } from '@/data/seo';

export const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>{SEO.about?.title || "About Valarinz Autos — Lagos's Trusted Volvo Specialist"}</title>
        <meta
          name="description"
          content={SEO.about?.description || 'Meet Valarinz — the Volvo specialist Lagos trusts.'}
        />
      </Helmet>

      <AboutHero />
      <OwnerStory />
      <ValuesGrid />
      <StatsBand />
      <Timeline />
      <TestimonialsSection />
      <AboutCTA />
    </>
  );
};
