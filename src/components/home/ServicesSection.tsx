import { FiTruck, FiTool, FiBookOpen, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SERVICES } from '@/data/services';
import type { ReactNode } from 'react';

const iconMap: Record<string, ReactNode> = {
  FiTruck: <FiTruck className="h-8 w-8 text-accent" />,
  FiTool: <FiTool className="h-8 w-8 text-accent" />,
  FiBookOpen: <FiBookOpen className="h-8 w-8 text-accent" />,
};

export const ServicesSection = () => {
  return (
    <section className="bg-light py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <AnimatedSection>
          <SectionHeading
            title="More Than Just Sales"
            subtitle="Full Volvo ownership support — from your first inquiry through every kilometer after."
            theme="light"
          />
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <AnimatedSection key={service.id} delay={index * 0.15}>
              <article className="group flex flex-col rounded-2xl border border-neutral/10 bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-lg">
                <div className="mb-4">{iconMap[service.icon]}</div>
                <h3 className="font-clash text-xl font-semibold text-dark">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 font-inter text-sm leading-relaxed text-neutral/70">
                  {service.description}
                </p>
                {service.isExternal ? (
                  <a
                    href={service.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1 font-inter text-sm font-medium text-accent transition-all duration-300 hover:gap-2"
                  >
                    {service.linkLabel}
                    <FiArrowRight className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    to={service.link}
                    className="mt-6 inline-flex items-center gap-1 font-inter text-sm font-medium text-accent transition-all duration-300 hover:gap-2"
                  >
                    {service.linkLabel}
                    <FiArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};
