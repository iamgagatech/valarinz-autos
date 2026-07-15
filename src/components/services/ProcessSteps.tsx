import { FiSearch, FiEye, FiFileText, FiHeart } from 'react-icons/fi';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

const steps = [
  {
    number: 1,
    icon: FiSearch,
    title: 'Browse & Inquire',
    description:
      "Browse our inventory online or WhatsApp Val directly. Describe what you're looking for — model, year, budget.",
  },
  {
    number: 2,
    icon: FiEye,
    title: 'View & Inspect',
    description:
      'Visit our Ojodu showroom. See the car. Inspect it. Test drive it. Val walks you through everything.',
  },
  {
    number: 3,
    icon: FiFileText,
    title: 'Paperwork & Payment',
    description:
      'Transparent pricing. Clean documentation. No hidden fees. Every paper explained.',
  },
  {
    number: 4,
    icon: FiHeart,
    title: 'Drive Home, Stay Supported',
    description:
      'Drive away confident. Val stays available for questions, servicing, and advice — for the life of your car.',
  },
];

export const ProcessSteps = () => {
  return (
    <section className="bg-dark py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <AnimatedSection>
          <SectionHeading
            title="How It Works"
            subtitle="Buying a Volvo from Valarinz is straightforward. No games. No pressure."
            theme="dark"
          />
        </AnimatedSection>

        <div className="mt-14">
          {/* Desktop horizontal layout */}
          <div className="hidden lg:block">
            <div className="relative flex items-start justify-between">
              {/* Connecting line */}
              <div className="absolute left-[calc(12.5%)] right-[calc(12.5%)] top-5 h-px border-t-2 border-dashed border-accent/20" />

              {steps.map((step, index) => (
                <AnimatedSection key={step.number} delay={index * 0.15}>
                  <div className="relative flex w-56 flex-col items-center text-center">
                    {/* Number circle */}
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-accent/20 font-clash text-sm font-semibold text-accent">
                      {step.number}
                    </div>

                    {/* Icon */}
                    <step.icon className="mt-4 h-8 w-8 text-accent/60" />

                    {/* Title */}
                    <h3 className="mt-4 font-clash text-base font-semibold text-white">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2 font-inter text-sm leading-relaxed text-light/70">
                      {step.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* Mobile vertical layout */}
          <div className="lg:hidden">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute bottom-0 left-5 top-0 w-px border-l-2 border-dashed border-accent/20" />

              <div className="flex flex-col gap-10">
                {steps.map((step, index) => (
                  <AnimatedSection key={step.number} delay={index * 0.1}>
                    <div className="relative flex gap-6">
                      {/* Number circle */}
                      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-dark font-clash text-sm font-semibold text-accent ring-4 ring-dark">
                        {step.number}
                      </div>

                      <div>
                        <h3 className="font-clash text-base font-semibold text-white">
                          {step.title}
                        </h3>
                        <p className="mt-2 font-inter text-sm leading-relaxed text-light/70">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
