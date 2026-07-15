import { FiPhone, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { GlowButton } from '@/components/ui/GlowButton';
import { Button } from '@/components/ui/Button';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { BUSINESS } from '@/data/business';
import { getWhatsAppUrl } from '@/utils/formatPhone';

const contactCards = [
  {
    id: 'call',
    icon: FiPhone,
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
    title: BUSINESS.phoneDisplay,
    description: 'Direct line to Val. No receptionist. No IVR. Real conversation.',
    ctaLabel: 'Call Now',
    ctaHref: `tel:${BUSINESS.phone}`,
    ctaVariant: 'primary' as const,
    isExternal: false,
  },
  {
    id: 'whatsapp',
    icon: FaWhatsapp,
    iconBg: 'bg-green-500/10',
    iconColor: 'text-green-500',
    title: 'Chat on WhatsApp',
    description: 'Preferred by most customers. Send photos, get quick replies, share documents.',
    ctaLabel: 'Start Chat',
    ctaHref: getWhatsAppUrl(BUSINESS.phone, BUSINESS.whatsappMessage),
    ctaVariant: 'whatsapp' as const,
    isExternal: true,
  },
  {
    id: 'visit',
    icon: FiMapPin,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    title: 'Ojodu, Ikeja',
    description: `${BUSINESS.address.full}. Open 24 hours Mon-Sat, Sun 6AM-4PM.`,
    ctaLabel: 'Get Directions',
    ctaHref: BUSINESS.address.mapsUrl,
    ctaVariant: 'outline' as const,
    isExternal: true,
  },
];

export const ContactInfo = () => {
  return (
    <section className="bg-light py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {contactCards.map((card, index) => (
            <AnimatedSection key={card.id} delay={index * 0.1}>
              <article className="flex h-full flex-col rounded-2xl border border-neutral/10 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${card.iconBg}`}
                >
                  <card.icon className={`h-7 w-7 ${card.iconColor}`} />
                </div>

                <h3 className="mt-5 font-clash text-xl font-semibold text-dark">
                  {card.title}
                </h3>

                <p className="mt-2 flex-1 font-inter text-sm leading-relaxed text-neutral/70">
                  {card.description}
                </p>

                <div className="mt-6">
                  {card.ctaVariant === 'whatsapp' ? (
                    <GlowButton
                      href={card.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="sm"
                      className="bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:bg-green-600 hover:shadow-[0_0_45px_rgba(34,197,94,0.5)]"
                    >
                      {card.ctaLabel}
                    </GlowButton>
                  ) : card.ctaVariant === 'outline' ? (
                    <Button
                      variant="outline"
                      href={card.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-dark/20 text-dark hover:bg-dark/5"
                    >
                      {card.ctaLabel}
                    </Button>
                  ) : (
                    <GlowButton href={card.ctaHref} size="sm">
                      {card.ctaLabel}
                    </GlowButton>
                  )}
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};
