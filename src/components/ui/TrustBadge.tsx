import { HiStar } from 'react-icons/hi';
import { BUSINESS } from '@/data/business';
import { cn } from '@/utils/cn';

type TrustBadgeSize = 'sm' | 'md' | 'lg';

interface TrustBadgeProps {
  size?: TrustBadgeSize;
  showReviews?: boolean;
  className?: string;
}

const sizeClasses: Record<TrustBadgeSize, { text: string; star: string }> = {
  sm: { text: 'text-xs', star: 'h-3 w-3' },
  md: { text: 'text-sm', star: 'h-4 w-4' },
  lg: { text: 'text-base', star: 'h-5 w-5' },
};

export const TrustBadge = ({
  size = 'md',
  showReviews = true,
  className,
}: TrustBadgeProps) => {
  const { text, star } = sizeClasses[size];

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      {/* Google "G" icon */}
      <span className={cn('font-inter font-bold text-[#4285F4]', text)}>G</span>
      <span className={cn('font-inter font-semibold text-dark', text)}>
        {BUSINESS.rating.score}
      </span>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <HiStar key={i} className={cn(star, 'text-accent')} />
        ))}
      </div>
      {showReviews && (
        <span className={cn('font-inter text-neutral', text)}>
          {BUSINESS.rating.count} Reviews
        </span>
      )}
    </div>
  );
};
