import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type BadgeVariant = 'default' | 'dark' | 'light';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
  icon?: ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-accent/20 text-accent border border-accent/30',
  dark: 'bg-white/10 text-white border border-white/10',
  light: 'bg-primary/10 text-primary border border-primary/10',
};

export const Badge = ({
  children,
  variant = 'default',
  className,
  icon,
}: BadgeProps) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-inter text-xs font-medium uppercase tracking-wider',
        variantClasses[variant],
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
};
