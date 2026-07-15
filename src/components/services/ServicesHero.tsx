import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { TrustBadge } from '@/components/ui/TrustBadge';

export const ServicesHero = () => {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section className="relative overflow-hidden bg-dark pb-20 pt-32">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: 'url(/images/services-servicing.jpg)' }}
        role="img"
        aria-label="Volvo servicing at Valarinz Autos workshop, Ojodu Lagos"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/90 to-dark" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Badge variant="default" className="font-mono">
              OUR SERVICES
            </Badge>
          </motion.div>

          <motion.h1
            className="mt-6 font-clash text-3xl font-bold text-white md:text-5xl"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Complete Volvo Care
          </motion.h1>

          <motion.p
            className="mx-auto mt-4 max-w-lg font-inter text-lg text-light/70"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Sales. Servicing. Consultancy. Everything your Volvo needs, in one trusted place.
          </motion.p>

          <motion.div
            className="mt-8 flex justify-center"
            initial={prefersReducedMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <TrustBadge size="md" className="text-white [&>span]:text-white/80" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
