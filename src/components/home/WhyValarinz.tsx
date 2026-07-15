import { FiHeart, FiAward, FiEye } from 'react-icons/fi';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { AngleDivider } from '@/components/ui/AngleDivider';

const features = [
  {
    icon: FiHeart,
    title: 'Family-Grade Trust.',
    body: "When you buy from Valarinz, you buy from family. We answer calls. We give honest advice. We stay with you long after the sale.",
  },
  {
    icon: FiAward,
    title: 'Volvo Expertise.',
    body: "Volvo isn't just what we sell — it's what we know. From diagnostics to maintenance consultancy, our knowledge runs deep.",
  },
  {
    icon: FiEye,
    title: 'What You See Is What You Get.',
    body: "No stories. No hidden issues. No pressure. Just honest cars at honest prices, backed by a reputation we've spent 6 years building.",
  },
];

export const WhyValarinz = () => {
  return (
    <>
      <AngleDivider position="top" fromColor="bg-white" toColor="bg-dark" />
      <section className="bg-dark py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <AnimatedSection>
            <SectionHeading
              title="Why Valarinz?"
              subtitle="Six years. 24 five-star reviews. One reputation."
              theme="dark"
            />
          </AnimatedSection>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5">
            {/* Left Column — Features */}
            <div className="flex flex-col gap-6 lg:col-span-3">
              {features.map((feature, index) => (
                <AnimatedSection key={feature.title} delay={index * 0.15} direction="left">
                  <GlassCard hover padding="p-6">
                    <div className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                        <feature.icon className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-clash text-lg font-semibold text-white">
                          {feature.title}
                        </h3>
                        <p className="mt-2 font-inter text-sm leading-relaxed text-light/70">
                          {feature.body}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </AnimatedSection>
              ))}
            </div>

            {/* Right Column — Owner */}
            <div className="lg:col-span-2">
              <AnimatedSection delay={0.3} direction="right">
                <GlassCard padding="p-8" className="flex flex-col items-center text-center">
                  <div className="relative">
                    <img
                      src="/images/owner-portrait.jpg"
                      alt="Valentine — Owner of Valarinz Autos, Lagos"
                      className="h-48 w-48 rounded-full border-4 border-accent/30 object-cover grayscale"
                      style={{ filter: 'grayscale(60%) sepia(20%)' }}
                    />
                  </div>
                  <h3 className="mt-6 font-clash text-xl font-semibold text-white">
                    Valentine
                  </h3>
                  <p className="font-inter text-sm text-accent">
                    Founder, Valarinz Autos
                  </p>
                  <div className="mt-6">
                    <span className="font-clash text-4xl leading-none text-accent/30">
                      &ldquo;
                    </span>
                    <p className="mt-1 font-inter text-sm italic text-light/60">
                      What you see is what you get. Supported for life.
                    </p>
                    <p className="mt-3 font-inter text-xs text-light/50">— Val</p>
                  </div>
                </GlassCard>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
