import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface PlaceholderImgProps {
  alt: string;
  aspectRatio?: string;
  className?: string;
  gradientFrom?: string;
  gradientTo?: string;
  icon?: ReactNode;
  label?: string;
}

export const PlaceholderImg = ({
  alt,
  aspectRatio = '4/3',
  className,
  gradientFrom = 'from-secondary',
  gradientTo = 'to-primary',
  icon,
  label,
}: PlaceholderImgProps) => {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        'flex flex-col items-center justify-center bg-gradient-to-br',
        gradientFrom,
        gradientTo,
        className
      )}
      style={{ aspectRatio }}
    >
      {icon && <div className="mb-2 text-white/30">{icon}</div>}
      {label && (
        <span className="font-clash text-sm font-medium tracking-wider text-white/40">
          {label}
        </span>
      )}
      {/* Volvo badge SVG silhouette */}
      {!icon && !label && (
        <svg
          viewBox="0 0 80 80"
          className="h-16 w-16 text-white/20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="40" cy="40" r="35" />
          <path d="M20 40 L35 55 L60 25" />
        </svg>
      )}
    </div>
  );
};
