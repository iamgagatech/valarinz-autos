import { FiMapPin, FiPhone, FiClock } from 'react-icons/fi';
import { GlowButton } from '@/components/ui/GlowButton';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { BUSINESS } from '@/data/business';

export const LocationSection = () => {
  return (
    <section className="bg-light py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Map */}
          <AnimatedSection direction="left">
            <div className="overflow-hidden rounded-2xl border border-neutral/10 shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.0!2d3.35!3d6.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzknMDAuMCJOIDPCsDIxJzAwLjAiRQ!5e0!3m2!1sen!2sng!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, aspectRatio: '4/3' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Valarinz Autos location — 79B Aina Street, Ojodu, Ikeja, Lagos"
              />
            </div>
          </AnimatedSection>

          {/* Info */}
          <AnimatedSection direction="right">
            <div className="flex flex-col justify-center gap-6">
              <h2 className="font-clash text-2xl font-semibold text-dark md:text-3xl">
                Visit Our Showroom
              </h2>

              <div className="flex items-start gap-3">
                <FiMapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <p className="font-inter text-base text-neutral/80">
                  {BUSINESS.address.full}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <FiPhone className="h-5 w-5 shrink-0 text-accent" />
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="font-inter text-lg font-semibold text-accent transition-colors hover:text-accent/80"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <FiClock className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="font-inter text-sm text-dark">
                    {BUSINESS.hours.weekdayDays}: {BUSINESS.hours.weekday}
                  </p>
                  <p className="font-inter text-sm text-dark">
                    Sunday: {BUSINESS.hours.sunday}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <GlowButton
                  href={BUSINESS.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                </GlowButton>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
