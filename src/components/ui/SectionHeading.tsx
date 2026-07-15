import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeading = ({
  title,
  subtitle,
  alignment = 'center',
  theme = 'light',
  className,
}: SectionHeadingProps) => {
  return (
    <div
      className={cn(
        alignment === 'center' && 'text-center',
        className
      )}
    >
      {theme === 'dark' && (
        <div
          className={cn(
            'mb-4 h-0.5 w-12 bg-accent',
            alignment === 'center' && 'mx-auto'
          )}
        />
      )}
      <h2
        className={cn(
          'font-clash text-2xl font-semibold md:text-4xl',
          theme === 'light' ? 'text-dark' : 'text-white'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mx-auto mt-3 max-w-2xl font-inter text-sm md:text-base',
            theme === 'light' ? 'text-neutral' : 'text-light/70'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
