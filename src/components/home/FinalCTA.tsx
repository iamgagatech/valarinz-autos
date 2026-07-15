import { FaWhatsapp } from 'react-icons/fa';
import { GlowButton } from '@/components/ui/GlowButton';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { AngleDivider } from '@/components/ui/AngleDivider';
import { BUSINESS } from '@/data/business';
import { getWhatsAppUrl } from '@/utils/formatPhone';

export const FinalCTA = () => {
  return (
    <>
      <AngleDivider position="bottom" fromColor="bg-light" toColor="bg-dark" />
      <section className="bg-dark py-20 md:py-32">
        <div className="mx-auto max-w-2xl px-6 text-center md:px-12">
          <AnimatedSection>
            <div className="mb-4 mx-auto h-0.5 w-12 bg-accent" />
            <h2 className="font-clash text-3xl font-semibold text-white md:text-5xl">
              Find Your Volvo Today
            </h2>
            <p className="mx-auto mt-4 max-w-lg font-inter text-lg text-light/70">
              Call Val directly. No call centers. No run-around. Just honest advice from Lagos&apos;s Volvo expert.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4">
              <GlowButton
                href={getWhatsAppUrl(BUSINESS.phone, BUSINESS.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                icon={<FaWhatsapp className="h-5 w-5" />}
                className="animate-pulse"
                // Pulse is subtle on the glow
              >
                WhatsApp Val Now
              </GlowButton>
              <a
                href={`tel:${BUSINESS.phone}`}
                className="font-inter text-sm text-light/60 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Or Call {BUSINESS.phoneDisplay}
              </a>
            </div>

            <p className="mt-10 font-inter text-xs text-light/60">
              4.9 stars · 24 Google Reviews · 6 Years in Lagos
            </p>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};
