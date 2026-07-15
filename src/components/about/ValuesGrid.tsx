import { FiShield, FiUsers, FiAward, FiClock, FiThumbsUp, FiStar } from 'react-icons/fi';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

const values = [
  {
    icon: FiShield,
    title: 'Integrity First',
    description:
      'No stories. No hidden issues. No pressure. What you see is what you get — every single time.',
  },
  {
    icon: FiUsers,
    title: 'Family Treatment',
    description:
      'Buy from us, you become family. We answer our phones. We remember your name. We care.',
  },
  {
    icon: FiAward,
    title: 'Volvo Expertise',
    description:
      "We don't sell every brand — we master one. Deep Volvo knowledge from diagnostics to model history.",
  },
  {
    icon: FiClock,
    title: 'Always Available',
    description:
      'Open 24 hours, 6 days a week. Sunday too. Val picks up the phone — not a call center.',
  },
  {
    icon: FiThumbsUp,
    title: 'After-Sales Promise',
    description:
      "The relationship doesn't end at the handshake. Lifetime support. Free consultancy. Real care.",
  },
  {
    icon: FiStar,
    title: 'Proven Track Record',
    description:
      "4.9 stars. 24 reviews. 200+ cars sold. The numbers don't lie — but the reviews tell the real story.",
  },
];

export const ValuesGrid = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <AnimatedSection>
          <SectionHeading
            title="The Valarinz Difference"
            subtitle="What makes us unlike any other car dealer in Lagos."
            theme="light"
          />
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <AnimatedSection key={value.title} delay={index * 0.1}>
              <article className="rounded-2xl border border-neutral/5 bg-light p-6 transition-shadow duration-300 hover:shadow-lg">
                <value.icon className="h-8 w-8 text-accent" />
                <h3 className="mt-4 font-clash text-lg font-semibold text-dark">
                  {value.title}
                </h3>
                <p className="mt-2 font-inter text-sm leading-relaxed text-neutral/70">
                  {value.description}
                </p>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};
