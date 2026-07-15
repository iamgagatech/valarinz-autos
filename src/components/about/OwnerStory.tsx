import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { AngleDivider } from '@/components/ui/AngleDivider';

export const OwnerStory = () => {
  return (
    <>
      <AngleDivider position="top" fromColor="bg-dark" toColor="bg-light" />
      <section className="bg-light py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-5 lg:gap-16">
            {/* Portrait */}
            <AnimatedSection direction="left" className="lg:col-span-2">
              <div className="overflow-hidden rounded-2xl border border-neutral/10 shadow-lg">
                <img
                  src="/images/owner-full.jpg"
                  alt="Valentine — Founder of Valarinz Autos, trusted Volvo specialist in Lagos"
                  className="aspect-[3/4] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </AnimatedSection>

            {/* Story */}
            <AnimatedSection direction="right" delay={0.15} className="lg:col-span-3">
              <div className="flex flex-col gap-6">
                {/* Quote decoration */}
                <span className="font-clash text-6xl leading-none text-accent/20">
                  &ldquo;
                </span>

                {/* Pull quote */}
                <p className="-mt-8 font-clash text-xl font-medium italic text-dark md:text-2xl">
                  I believe selling a car isn&apos;t a transaction — it&apos;s the start of a relationship.
                </p>

                {/* Body paragraphs */}
                <p className="font-inter text-base leading-relaxed text-neutral/70">
                  Valentine started Valarinz Autos with a simple belief: buying a car in Lagos shouldn&apos;t feel like a gamble. After years of watching friends and family get burned by dishonest dealers, he set out to build something different.
                </p>

                <p className="font-inter text-base leading-relaxed text-neutral/70">
                  He chose Volvo because he believes in the engineering. Safety isn&apos;t a feature — it&apos;s a philosophy. And every car he sells comes with something no other dealer offers: his personal guarantee.
                </p>

                <p className="font-inter text-base leading-relaxed text-neutral/70">
                  Six years and 200+ cars later, the reviews speak for themselves. But Val will tell you the real reward is when a customer comes back for their second car — or calls just to say thank you.
                </p>

                {/* Signature */}
                <p className="mt-2 font-clash text-lg font-semibold text-accent">
                  — Valentine
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};
