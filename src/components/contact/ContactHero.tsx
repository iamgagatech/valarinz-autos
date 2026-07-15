import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { TrustBadge } from '@/components/ui/TrustBadge';

export const ContactHero = () => {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section className="relative overflow-hidden bg-dark pb-16 pt-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-dark to-dark" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Badge variant="default" className="font-mono">
              GET IN TOUCH
            </Badge>
          </motion.div>

          <motion.h1
            className="mt-6 font-clash text-3xl font-bold text-white md:text-5xl"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Let&apos;s Talk Volvo
          </motion.h1>

          <motion.p
            className="mx-auto mt-4 max-w-lg font-inter text-lg text-light/70"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            No contact forms that go nowhere. No automated replies. Just Val, his phone, and honest answers.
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
