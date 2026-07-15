import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';

export const AboutHero = () => {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section className="relative overflow-hidden bg-dark pb-20 pt-32">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: 'url(/images/owner-full.jpg)' }}
        role="img"
        aria-label="Valarinz Autos showroom, Ojodu Ikeja — your trusted Volvo specialist"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/90 to-dark" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Badge variant="default" className="font-mono">
              OUR STORY
            </Badge>
          </motion.div>

          <motion.h1
            className="mt-6 font-clash text-3xl font-bold text-white md:text-5xl"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Built on Trust.
            <br />
            Driven by Integrity.
          </motion.h1>

          <motion.p
            className="mx-auto mt-4 max-w-xl font-inter text-lg text-light/70"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            From one man&apos;s passion for Volvo to Lagos&apos;s most trusted Volvo specialist. This is Valarinz.
          </motion.p>
        </div>
      </div>
    </section>
  );
};
