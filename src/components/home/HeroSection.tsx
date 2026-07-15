import { FiArrowRight, FiPhone, FiChevronDown } from 'react-icons/fi';
import { HiStar } from 'react-icons/hi';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { GlowButton } from '@/components/ui/GlowButton';
import { Button } from '@/components/ui/Button';
import { BUSINESS } from '@/data/business';

export const HeroSection = () => {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section className="relative min-h-screen overflow-hidden bg-dark">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/hero-main.jpg)' }}
        role="img"
        aria-label="Volvo XC90 at Valarinz Autos showroom, Ojodu Ikeja Lagos"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/60 to-transparent" />
      </div>

      {/* Geometric Decorative Line - Desktop Only */}
      <svg
        className="absolute bottom-20 right-10 hidden h-64 w-64 rotate-[15deg] text-accent/10 lg:block"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <line x1="0" y1="100" x2="200" y2="0" />
        <line x1="0" y1="150" x2="200" y2="50" />
        <line x1="0" y1="200" x2="200" y2="100" />
      </svg>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
          <div className="flex max-w-2xl flex-col gap-6">
            {/* Badge */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Badge variant="default" className="font-mono">
                LAGOS&apos;S VOLVO SPECIALIST
              </Badge>
            </motion.div>

            {/* H1 */}
            <motion.h1
              className="font-clash text-5xl font-bold leading-tight text-gradient-hero md:text-7xl"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              Your Next Volvo,
              <br />
              The Right Way.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="max-w-lg font-inter text-lg text-light/80 md:text-xl"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              4.9★ rated. Family-grade trust. Lifetime after-sales support. Welcome to Valarinz Autos.
            </motion.p>

            {/* CTA Row */}
            <motion.div
              className="flex flex-col gap-4 sm:flex-row sm:items-center"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <GlowButton
                to="/inventory"
                icon={<FiArrowRight className="h-5 w-5" />}
                size="lg"
              >
                Browse Inventory
              </GlowButton>
              <Button
                variant="outline"
                size="lg"
                href={`tel:${BUSINESS.phone}`}
                icon={<FiPhone className="h-5 w-5" />}
              >
                Call Val
              </Button>
            </motion.div>

            {/* Trust Signal */}
            <motion.div
              className="flex items-center gap-2 pt-2"
              initial={prefersReducedMotion ? {} : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <span className="font-inter text-sm font-bold text-[#4285F4]">G</span>
              <span className="font-inter text-xs font-semibold text-white/80">
                {BUSINESS.rating.score}
              </span>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <HiStar key={i} className="h-3 w-3 text-accent" />
                ))}
              </div>
              <span className="font-inter text-xs text-light/60">
                {BUSINESS.rating.count} Reviews
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <FiChevronDown className="h-6 w-6 text-neutral/40" />
      </motion.div>
    </section>
  );
};
