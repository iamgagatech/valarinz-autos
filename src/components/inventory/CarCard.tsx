import { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { GlowButton } from '@/components/ui/GlowButton';
import { PlaceholderImg } from '@/components/ui/PlaceholderImg';
import { Badge } from '@/components/ui/Badge';
import { BUSINESS } from '@/data/business';
import { getWhatsAppUrl } from '@/utils/formatPhone';
import { getCarPrimaryImage, getCarImageAlt } from '@/utils/carImages';
import { cn } from '@/utils/cn';
import type { Car } from '@/types';

type CarCardVariant = 'grid' | 'list' | 'featured';

interface CarCardProps {
  car: Car;
  variant?: CarCardVariant;
  onViewDetails?: (car: Car) => void;
  className?: string;
}

const formatPrice = (price: number): string => {
  if (price >= 1000000) {
    return `₦${(price / 1000000).toFixed(0)}M`;
  }
  return `₦${price.toLocaleString()}`;
};

const formatMileage = (km: number): string => {
  if (km >= 1000) {
    return `${(km / 1000).toFixed(0)}k km`;
  }
  return `${km} km`;
};

const statusColors: Record<Car['status'], string> = {
  Available: 'bg-green-500/90 text-white',
  Sold: 'bg-neutral/70 text-white',
  Reserved: 'bg-amber-500/90 text-white',
};

export const CarCard = ({
  car,
  variant = 'grid',
  onViewDetails,
  className,
}: CarCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const imagePath = getCarPrimaryImage(car);
  const imageAlt = getCarImageAlt(car);

  const whatsappMessage = `Hello Val, I'm interested in the ${car.year} ${car.make} ${car.model} ${car.trim || ''} (${car.exteriorColor}). Is it still available? (from website)`;
  const whatsappUrl = getWhatsAppUrl(BUSINESS.phone, whatsappMessage);

  // Reset image state when car changes
  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [car.id]);

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(car);
    }
  };

  const renderImage = (aspectClass: string = 'aspect-[4/3]') => {
    if (imageError) {
      return (
        <PlaceholderImg
          alt={imageAlt}
          aspectRatio={aspectClass === 'aspect-square' ? '1/1' : '4/3'}
          label={car.model}
          className="h-full w-full"
        />
      );
    }

    return (
      <>
        {!imageLoaded && (
          <PlaceholderImg
            alt={imageAlt}
            aspectRatio={aspectClass === 'aspect-square' ? '1/1' : '4/3'}
            label={car.model}
            className="absolute inset-0 h-full w-full"
          />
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
    );
  };

  if (variant === 'list') {
    return (
      <article
        className={cn(
          'group flex flex-col overflow-hidden rounded-2xl border border-neutral/10 bg-white shadow-sm transition-all duration-300 hover:shadow-lg md:flex-row',
          className
        )}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-square md:w-64">
          {renderImage('aspect-square')}
          <span
            className={cn(
              'absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium',
              statusColors[car.status]
            )}
          >
            {car.status}
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="light">{car.year}</Badge>
              <Badge variant="default">{car.condition}</Badge>
            </div>
            <h3 className="mt-2 font-clash text-lg font-semibold text-dark transition-colors group-hover:text-accent">
              {car.make} {car.model} {car.trim}
            </h3>
            <p className="mt-2 font-mono text-xs text-neutral">
              {formatMileage(car.mileage)} · {car.fuelType} · {car.transmission}
            </p>
            <p className="mt-3 line-clamp-2 font-inter text-sm text-neutral">
              {car.description}
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <p className="font-inter text-lg font-bold text-accent">
              {formatPrice(car.price)}
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={handleViewDetails}
                className="font-inter text-sm font-medium text-accent hover:underline"
              >
                View Details
              </button>
              <GlowButton
                size="sm"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                icon={<FaWhatsapp className="h-4 w-4" />}
              >
                WhatsApp
              </GlowButton>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Grid variant (default)
  return (
    <article
      className={cn(
        'group overflow-hidden rounded-2xl border border-neutral/10 bg-white shadow-sm transition-all duration-300 hover:shadow-lg',
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {renderImage()}
        <span
          className={cn(
            'absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium',
            statusColors[car.status]
          )}
        >
          {car.status}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center gap-2">
          <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            {car.year}
          </span>
          <span className="rounded bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
            {car.condition}
          </span>
        </div>

        <h3 className="font-clash text-lg font-semibold text-dark transition-colors group-hover:text-accent">
          {car.make} {car.model} {car.trim}
        </h3>

        <p className="font-mono text-xs text-neutral">
          {formatMileage(car.mileage)} · {car.fuelType} · {car.transmission}
        </p>

        <p className="font-inter text-lg font-bold text-accent">
          {formatPrice(car.price)}
        </p>

        <div className="mt-2 flex items-center justify-between">
          <button
            onClick={handleViewDetails}
            className="font-inter text-sm font-medium text-accent hover:underline"
          >
            View Details
          </button>
          <GlowButton
            size="sm"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            icon={<FaWhatsapp className="h-4 w-4" />}
          >
            WhatsApp
          </GlowButton>
        </div>
      </div>
    </article>
  );
};
