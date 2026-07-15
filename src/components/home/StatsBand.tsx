import { StatsCounter } from '@/components/ui/StatsCounter';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

const stats = [
  { endValue: 200, suffix: '+', label: 'Cars Sold' },
  { endValue: 6, suffix: '+', label: 'Years Serving Lagos' },
  { endValue: 24, suffix: '', label: 'Five-Star Reviews' },
  { endValue: 1000, suffix: '+', label: 'Happy Kilometers Supported' },
];

export const StatsBand = () => {
  return (
    <section className="relative overflow-hidden bg-dark py-16 md:py-24">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(135deg, rgba(28,61,94,0.3) 0%, rgba(11,22,34,0.5) 100%)',
        }}
      />
      <div className="absolute inset-0 bg-dark/80" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <AnimatedSection>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
            {stats.map((stat) => (
              <StatsCounter
                key={stat.label}
                endValue={stat.endValue}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
