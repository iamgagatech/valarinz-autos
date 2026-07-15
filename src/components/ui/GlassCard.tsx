import type { ReactNode, ElementType } from 'react';
import { cn } from '@/utils/cn';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  hover?: boolean;
  padding?: string;
}

export const GlassCard = ({
  children,
  className,
  as: Component = 'div',
  hover = true,
  padding = 'p-6',
}: GlassCardProps) => {
  return (
    <Component
      className={cn(
        'rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl',
        hover && 'transition-colors duration-300 hover:bg-white/[0.07]',
        padding,
        className
      )}
    >
      {children}
    </Component>
  );
};
