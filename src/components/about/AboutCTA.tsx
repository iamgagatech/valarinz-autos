import { GlowButton } from '@/components/ui/GlowButton';
import { Button } from '@/components/ui/Button';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { BUSINESS } from '@/data/business';
import { getWhatsAppUrl } from '@/utils/formatPhone';

export const AboutCTA = () => {
  return (
    <section className="bg-light py-16">
      <div className="mx-auto max-w-lg px-6 text-center md:px-12">
        <AnimatedSection>
          <h2 className="font-clash text-2xl font-semibold text-dark md:text-3xl">
            Meet Val in Person
          </h2>
          <p className="mt-4 font-inter text-sm leading-relaxed text-neutral/70">
            Come see our showroom. Inspect a Volvo. Have a conversation. No pressure — just good cars and honest people.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <GlowButton
              href={BUSINESS.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Our Showroom
            </GlowButton>
            <Button
              variant="outline"
              href={getWhatsAppUrl(BUSINESS.phone, BUSINESS.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="border-dark/20 text-dark hover:bg-dark/5"
            >
              WhatsApp Val
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
