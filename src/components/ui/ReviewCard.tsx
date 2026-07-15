import { HiStar } from 'react-icons/hi';
import { cn } from '@/utils/cn';

interface ReviewCardProps {
  name: string;
  review: string;
  rating: number;
  reviewerTag?: string;
  response?: string;
  className?: string;
}

const getInitials = (name: string): string => {
  const parts = name.split(' ');
  return parts
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
};

export const ReviewCard = ({
  name,
  review,
  rating,
  reviewerTag,
  response,
  className,
}: ReviewCardProps) => {
  return (
    <div
      className={cn(
        'flex h-full flex-col gap-4 rounded-2xl border border-neutral/5 bg-light p-6',
        className
      )}
    >
      {/* Stars */}
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <HiStar
            key={i}
            className={cn(
              'h-4 w-4',
              i < rating ? 'text-accent' : 'text-neutral/20'
            )}
          />
        ))}
      </div>

      {/* Quote */}
      <p className="line-clamp-5 font-inter text-sm italic text-neutral/80">
        &ldquo;{review}&rdquo;
      </p>

      {/* Reviewer */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20">
          <span className="font-inter text-xs font-semibold text-accent">
            {getInitials(name)}
          </span>
        </div>
        <div>
          <p className="font-inter text-sm font-semibold text-dark">{name}</p>
          {reviewerTag && (
            <p className="font-inter text-xs text-neutral">{reviewerTag}</p>
          )}
        </div>
      </div>

      {/* Owner response */}
      {response && (
        <>
          <hr className="border-neutral/10" />
          <div className="rounded-xl bg-white p-3">
            <p className="font-inter text-xs font-medium text-dark">Response from owner</p>
            <p className="mt-1 font-inter text-xs text-neutral">{response}</p>
          </div>
        </>
      )}
    </div>
  );
};
