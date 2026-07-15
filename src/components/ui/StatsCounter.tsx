import { useCountUp } from '@/hooks/useCountUp';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/utils/cn';

interface StatsCounterProps {
  endValue: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  label: string;
  className?: string;
}

export const StatsCounter = ({
  endValue,
  prefix = '',
  suffix = '',
  duration = 2,
  label,
  className,
}: StatsCounterProps) => {
  const { ref, inView } = useScrollReveal();

  const displayValue = useCountUp({
    end: endValue,
    duration,
    prefix,
    suffix,
    enabled: inView,
  });

  return (
    <div ref={ref} className={cn('flex flex-col items-center', className)}>
      <span className="font-clash text-4xl font-bold text-accent md:text-6xl">
        {displayValue}
      </span>
      <span className="mt-2 font-inter text-sm uppercase tracking-wider text-light/60">
        {label}
      </span>
    </div>
  );
};
