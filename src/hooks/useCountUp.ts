import { useEffect, useRef, useState } from 'react';

interface UseCountUpParams {
  end: number;
  duration?: number;
  start?: number;
  prefix?: string;
  suffix?: string;
  enabled?: boolean;
}

const easeOutQuad = (t: number): number => t * (2 - t);

const formatNumber = (num: number): string => {
  return Math.floor(num).toLocaleString('en-US');
};

export const useCountUp = ({
  end,
  duration = 2,
  start = 0,
  prefix = '',
  suffix = '',
  enabled = false,
}: UseCountUpParams): string => {
  const [displayValue, setDisplayValue] = useState(`${prefix}${formatNumber(start)}${suffix}`);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!enabled || hasAnimated.current) return;

    hasAnimated.current = true;
    const durationMs = duration * 1000;

    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / durationMs, 1);
      const easedProgress = easeOutQuad(progress);
      const currentValue = start + (end - start) * easedProgress;

      setDisplayValue(`${prefix}${formatNumber(currentValue)}${suffix}`);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enabled, end, duration, start, prefix, suffix]);

  return displayValue;
};
