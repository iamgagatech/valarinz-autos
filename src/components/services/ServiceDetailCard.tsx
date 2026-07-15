import { FiCheck, FiTruck, FiTool, FiBookOpen } from 'react-icons/fi';
import { GlowButton } from '@/components/ui/GlowButton';
import { PlaceholderImg } from '@/components/ui/PlaceholderImg';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { cn } from '@/utils/cn';
import type { Service } from '@/types';
import type { ReactNode } from 'react';

interface ServiceDetailCardProps {
  service: Service;
  index: number;
}

const iconMap: Record<string, ReactNode> = {
  FiTruck: <FiTruck className="h-10 w-10 text-accent" />,
  FiTool: <FiTool className="h-10 w-10 text-accent" />,
  FiBookOpen: <FiBookOpen className="h-10 w-10 text-accent" />,
};

const serviceImages: Record<string, string> = {
  sales: '/images/services-sales.jpg',
  servicing: '/images/services-servicing.jpg',
  consultancy: '/images/services-consultancy.jpg',
};

const serviceFeatures: Record<string, string[]> = {
  sales: [
    'Multi-point Val inspection on every vehicle',
    'Full history verification before listing',
    'After-sales support included — for life',
  ],
  servicing: [
    'Genuine Volvo diagnostic tools',
    'Experienced Volvo technicians',
    'Transparent pricing, no surprises',
  ],
  consultancy: [
    'Expert advice from Val himself',
    'No obligation — just honest answers',
    'Available on WhatsApp anytime',
  ],
};

const serviceDescriptions: Record<string, string> = {
  sales:
    'Finding the right Volvo is more than browsing inventory — it\'s about trust. Every car that enters our lot goes through a rigorous inspection process. We verify service history, check for hidden issues, and only list vehicles that meet our standards. When you buy from Valarinz, you\'re buying peace of mind.',
  servicing:
    'Volvo engineering is precision engineering. It deserves expert hands. Our workshop is equipped with genuine diagnostic tools, and our technicians understand Volvo systems inside and out. From routine maintenance to complex repairs, we treat your car the way we\'d treat our own.',
  consultancy:
    'Not sure about that dashboard warning? Wondering if a service quote is fair? Want advice before buying a Volvo elsewhere? Val\'s knowledge is free. Call or WhatsApp anytime for honest guidance — whether you\'re a customer or not. That\'s the Valarinz way.',
};

export const ServiceDetailCard = ({ service, index }: ServiceDetailCardProps) => {
  const isEven = index % 2 === 1;
  const bgColor = index === 1 ? 'bg-white' : 'bg-light';
  const imageUrl = serviceImages[service.id];
  const features = serviceFeatures[service.id] || [];
  const fullDescription = serviceDescriptions[service.id] || service.description;

  return (
    <section className={cn('py-16 md:py-24', bgColor)}>
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div
          className={cn(
            'grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16',
            isEven && 'lg:[&>*:first-child]:order-2'
          )}
        >
          {/* Image */}
          <AnimatedSection direction={isEven ? 'right' : 'left'}>
            <div className="overflow-hidden rounded-2xl shadow-lg">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={`${service.title} at Valarinz Autos, Ojodu Lagos`}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <PlaceholderImg
                  alt={service.title}
                  aspectRatio="4/3"
                  icon={iconMap[service.icon]}
                  label={service.title}
                  className="w-full"
                />
              )}
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection direction={isEven ? 'left' : 'right'} delay={0.1}>
            <div className="flex flex-col gap-5">
              <div>{iconMap[service.icon]}</div>

              <h2 className="font-clash text-2xl font-semibold text-dark md:text-3xl">
                {service.title}
              </h2>

              <p className="font-inter text-base leading-relaxed text-neutral/70">
                {fullDescription}
              </p>

              {/* Features list */}
              <ul className="mt-2 flex flex-col gap-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <FiCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span className="font-inter text-sm text-neutral/80">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4">
                {service.isExternal ? (
                  <GlowButton
                    href={service.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {service.linkLabel}
                  </GlowButton>
                ) : (
                  <GlowButton to={service.link}>{service.linkLabel}</GlowButton>
                )}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
