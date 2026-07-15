import { useInView } from 'react-intersection-observer';

interface UseScrollRevealOptions {
  threshold?: number;
  triggerOnce?: boolean;
}

export const useScrollReveal = (options?: UseScrollRevealOptions) => {
  const { ref, inView } = useInView({
    threshold: options?.threshold ?? 0.15,
    triggerOnce: options?.triggerOnce ?? true,
  });

  return { ref, inView };
};
