import { cn } from '@/utils/cn';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export const PageHeader = ({ title, subtitle, className }: PageHeaderProps) => {
  return (
    <section
      className={cn(
        'bg-dark pb-16 pt-28 md:pb-20 md:pt-36',
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h1 className="font-clash text-3xl font-bold text-white md:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-xl font-inter text-base text-light/70 md:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};
