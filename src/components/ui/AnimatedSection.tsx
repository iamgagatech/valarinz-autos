import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/utils/cn';

interface AnimatedSectionProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right';
}

const getInitial = (direction: 'up' | 'left' | 'right') => {
  switch (direction) {
    case 'left':
      return { x: -40, y: 0, opacity: 0, filter: 'blur(4px)' };
    case 'right':
      return { x: 40, y: 0, opacity: 0, filter: 'blur(4px)' };
    case 'up':
    default:
      return { x: 0, y: 40, opacity: 0, filter: 'blur(4px)' };
  }
};

export const AnimatedSection = ({
  children,
  delay = 0,
  className,
  direction = 'up',
}: AnimatedSectionProps) => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={getInitial(direction)}
      animate={
        inView
          ? { x: 0, y: 0, opacity: 1, filter: 'blur(0px)' }
          : getInitial(direction)
      }
      transition={{
        duration: 0.7,
        delay,
        ease: 'easeOut',
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};
