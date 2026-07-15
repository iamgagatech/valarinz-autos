import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { AngleDivider } from '@/components/ui/AngleDivider';

const milestones = [
  {
    year: '2020',
    title: 'The Beginning',
    description:
      'Valarinz Autos founded. First Volvo sold from a small lot. The promise was the same then as now: honesty first.',
  },
  {
    year: '2021',
    title: 'Growing Trust',
    description:
      "50 cars sold. First 5-star reviews appear. Word spreads — 'You have to meet Val.'",
  },
  {
    year: '2023',
    title: "Lagos's Volvo Specialist",
    description:
      '100+ cars sold. Reputation cemented. Customers drive from across Lagos to buy from Valarinz.',
  },
  {
    year: '2026',
    title: 'Today',
    description:
      "200+ cars. 24 five-star reviews. Lagos's most trusted Volvo dealer. And we're just getting started.",
  },
];

export const Timeline = () => {
  return (
    <>
      <AngleDivider position="top" fromColor="bg-white" toColor="bg-dark" />
      <section className="bg-dark py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <AnimatedSection>
            <SectionHeading
              title="Our Journey"
              subtitle="From passion to reputation — the Valarinz story in milestones."
              theme="dark"
            />
          </AnimatedSection>

          <div className="mx-auto mt-14 max-w-2xl">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[7px] top-0 bottom-0 w-px bg-accent/20" />

              <div className="flex flex-col gap-8">
                {milestones.map((milestone, index) => (
                  <AnimatedSection key={milestone.year} delay={index * 0.15}>
                    <div className="relative flex gap-6">
                      {/* Dot */}
                      <div className="relative z-10 mt-1 h-4 w-4 shrink-0 rounded-full bg-accent ring-4 ring-dark" />

                      {/* Content */}
                      <GlassCard padding="p-5" className="flex-1">
                        <span className="font-clash text-sm font-bold uppercase tracking-wider text-accent">
                          {milestone.year}
                        </span>
                        <h3 className="mt-2 font-clash text-base font-semibold text-white">
                          {milestone.title}
                        </h3>
                        <p className="mt-2 font-inter text-sm leading-relaxed text-light/70">
                          {milestone.description}
                        </p>
                      </GlassCard>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
