import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlowButton } from '@/components/ui/GlowButton';
import { Badge } from '@/components/ui/Badge';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { getFeaturedCars } from '@/data/inventory';
import { getCarPrimaryImage, getCarImageAlt } from '@/utils/carImages';
import { cn } from '@/utils/cn';
import type { Car } from '@/types';

const formatPrice = (price: number): string => {
  return `₦${(price / 1000000).toFixed(0)}M`;
};

const formatMileage = (km: number): string => {
  return `${(km / 1000).toFixed(0)}k km`;
};

interface FeaturedCarCardProps {
  car: Car;
}

const FeaturedCarCard = ({ car }: FeaturedCarCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const imagePath = getCarPrimaryImage(car);
  const imageAlt = getCarImageAlt(car);

  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [car.id]);

  return (
    <article className="group overflow-hidden rounded-2xl border border-neutral/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl">
      {/* Image Area */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-secondary to-primary">
        {!imageError ? (
          <>
            {!imageLoaded && (
              <div className="absolute inset-0 flex h-full flex-col items-center justify-center">
                <svg
                  viewBox="0 0 80 80"
                  className="h-20 w-20 text-white/20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="40" cy="40" r="35" />
                  <path d="M20 40 L35 55 L60 25" />
                </svg>
                <span className="mt-2 font-clash text-lg font-medium tracking-wider text-white/40">
                  {car.model}
                </span>
              </div>
            )}
            <img
              src={imagePath}
              alt={imageAlt}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              className={cn(
                'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105',
                !imageLoaded && 'opacity-0'
              )}
            />
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center">
            <svg
              viewBox="0 0 80 80"
              className="h-20 w-20 text-white/20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="40" cy="40" r="35" />
              <path d="M20 40 L35 55 L60 25" />
            </svg>
            <span className="mt-2 font-clash text-lg font-medium tracking-wider text-white/40">
              {car.model}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Badge row */}
        <div className="flex items-center gap-2">
          <Badge variant="light">{car.year}</Badge>
          <Badge variant="light">{car.condition}</Badge>
        </div>

        {/* Model name */}
        <h3 className="mt-3 font-clash text-xl font-semibold text-dark">
          Volvo {car.model} {car.trim}
        </h3>

        {/* Specs */}
        <div className="mt-3 flex items-center gap-3 font-mono text-sm text-neutral">
          <span>{formatMileage(car.mileage)}</span>
          <span className="text-neutral/50">·</span>
          <span>{car.fuelType}</span>
          <span className="text-neutral/50">·</span>
          <span>{car.transmission}</span>
        </div>

        {/* Price */}
        <p className="mt-4 font-inter text-lg font-semibold text-accent">
          From {formatPrice(car.price)}
        </p>

        {/* Link */}
        <Link
          to={`/inventory/${car.id}`}
          className="mt-3 inline-flex items-center gap-1 font-inter text-sm text-accent transition-all duration-300 hover:gap-2 hover:underline"
        >
          View Details
          <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
};

export const FeaturedInventory = () => {
  const cars = getFeaturedCars();

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <AnimatedSection>
          <SectionHeading
            title="Available Volvo Models"
            subtitle="Hand-picked for quality. Every car comes with Val's personal guarantee."
            theme="light"
          />
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {cars.map((car, index) => (
            <AnimatedSection key={car.id} delay={index * 0.15}>
              <FeaturedCarCard car={car} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3}>
          <div className="mt-12 text-center">
            <GlowButton to="/inventory" icon={<FiArrowRight className="h-5 w-5" />}>
              View Full Inventory
            </GlowButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
