import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

type GlowButtonSize = 'sm' | 'md' | 'lg';

interface GlowButtonProps {
  children: ReactNode;
  icon?: ReactNode;
  size?: GlowButtonSize;
  className?: string;
  href?: string;
  to?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
}

const sizeClasses: Record<GlowButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export const GlowButton = ({
  children,
  icon,
  size = 'md',
  className,
  href,
  to,
  onClick,
  target,
  rel,
}: GlowButtonProps) => {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-xl bg-accent font-inter font-medium text-dark',
    'shadow-[0_0_30px_rgba(200,146,59,0.3)] transition-all duration-500',
    'hover:shadow-[0_0_45px_rgba(200,146,59,0.5)] hover:scale-[1.02] hover:bg-accent/90',
    'focus:ring-2 focus:ring-accent/50 focus:outline-none',
    'active:scale-[0.98]',
    sizeClasses[size],
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {icon}
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel}>
        {icon}
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {icon}
      {children}
    </button>
  );
};
