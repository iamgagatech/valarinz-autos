import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiPhone, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { Badge } from '@/components/ui/Badge';
import { GlowButton } from '@/components/ui/GlowButton';
import { Button } from '@/components/ui/Button';
import { PlaceholderImg } from '@/components/ui/PlaceholderImg';
import { BUSINESS } from '@/data/business';
import { getWhatsAppUrl } from '@/utils/formatPhone';
import { loadCarImages, getCarImageAlt } from '@/utils/carImages';
import { cn } from '@/utils/cn';
import type { Car } from '@/types';

interface CarDetailModalProps {
  car: Car | null;
  isOpen: boolean;
  onClose: () => void;
}

const formatPrice = (price: number): string => {
  return `₦${price.toLocaleString()}`;
};

const formatMileage = (km: number): string => {
  return `${km.toLocaleString()} km`;
};

export const CarDetailModal = ({ car, isOpen, onClose }: CarDetailModalProps) => {
  const [images, setImages] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Load car images when modal opens
  useEffect(() => {
    if (isOpen && car) {
      setImagesLoaded(false);
      setCurrentImageIndex(0);
      loadCarImages(car).then((loadedImages) => {
        setImages(loadedImages);
        setImagesLoaded(true);
      });
    }
  }, [isOpen, car]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const goToPrevious = useCallback(() => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const goToNext = useCallback(() => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  // Keyboard navigation for images
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen || images.length <= 1) return;
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, images.length, goToPrevious, goToNext]);

  if (!car) return null;

  const whatsappMessage = `Hello Val, I'm interested in the ${car.year} ${car.make} ${car.model} ${car.trim || ''} (${car.exteriorColor}) listed at ₦${(car.price / 1000000).toFixed(0)}M. Is it still available? I'd like to know more details. (from website)`;

  const specs = [
    { label: 'Mileage', value: formatMileage(car.mileage) },
    { label: 'Fuel Type', value: car.fuelType },
    { label: 'Transmission', value: car.transmission },
    { label: 'Exterior Color', value: car.exteriorColor },
    { label: 'Condition', value: car.condition },
    { label: 'Status', value: car.status },
  ];

  const hasMultipleImages = images.length > 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-dark/80 backdrop-blur-sm" />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-dark shadow-lg transition-colors hover:bg-light"
              aria-label="Close modal"
            >
              <FiX className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Image Gallery */}
              <div className="relative aspect-[4/3] bg-gradient-to-br from-secondary to-primary md:aspect-auto md:min-h-[500px]">
                {imagesLoaded && images.length > 0 ? (
                  <>
                    <img
                      src={images[currentImageIndex]}
                      alt={getCarImageAlt(car, currentImageIndex + 1)}
                      className="h-full w-full object-cover"
                    />

                    {/* Navigation arrows */}
                    {hasMultipleImages && (
                      <>
                        <button
                          onClick={goToPrevious}
                          className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-dark shadow-lg transition-colors hover:bg-white"
                          aria-label="Previous image"
                        >
                          <FiChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          onClick={goToNext}
                          className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-dark shadow-lg transition-colors hover:bg-white"
                          aria-label="Next image"
                        >
                          <FiChevronRight className="h-5 w-5" />
                        </button>

                        {/* Dots indicator */}
                        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
                          {images.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setCurrentImageIndex(index)}
                              className={cn(
                                'h-2 rounded-full transition-all duration-300',
                                currentImageIndex === index
                                  ? 'w-6 bg-white'
                                  : 'w-2 bg-white/50 hover:bg-white/80'
                              )}
                              aria-label={`Go to image ${index + 1}`}
                            />
                          ))}
                        </div>

                        {/* Image counter */}
                        <div className="absolute right-3 top-3 z-10 rounded-full bg-dark/60 px-3 py-1 font-inter text-xs text-white">
                          {currentImageIndex + 1} / {images.length}
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <PlaceholderImg
                    alt={getCarImageAlt(car)}
                    aspectRatio="auto"
                    label={car.model}
                    className="h-full min-h-[300px] w-full"
                  />
                )}
              </div>

              {/* Content */}
              <div className="flex flex-col p-6 md:p-8">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="light">{car.year}</Badge>
                  <Badge variant="default">{car.condition}</Badge>
                  <Badge
                    variant={car.status === 'Available' ? 'default' : 'dark'}
                  >
                    {car.status}
                  </Badge>
                </div>

                {/* Title */}
                <h2
                  id="modal-title"
                  className="mt-4 font-clash text-2xl font-bold text-dark"
                >
                  {car.year} {car.make} {car.model} {car.trim}
                </h2>

                {/* Price */}
                <p className="mt-2 font-inter text-2xl font-bold text-accent">
                  {formatPrice(car.price)}
                </p>

                <hr className="my-6 border-neutral/10" />

                {/* Specs grid */}
                <div className="grid grid-cols-2 gap-4">
                  {specs.map((spec) => (
                    <div key={spec.label}>
                      <p className="font-inter text-xs uppercase tracking-wider text-neutral">
                        {spec.label}
                      </p>
                      <p className="mt-1 font-inter text-sm font-medium text-dark">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <div className="mt-6">
                  <p className="font-inter text-xs uppercase tracking-wider text-neutral">
                    Description
                  </p>
                  <p className="mt-2 font-inter text-sm leading-relaxed text-neutral/70">
                    {car.description}
                  </p>
                </div>

                <hr className="my-6 border-neutral/10" />

                {/* CTAs */}
                <div className="mt-auto flex flex-col gap-3">
                  <GlowButton
                    href={getWhatsAppUrl(BUSINESS.phone, whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon={<FaWhatsapp className="h-5 w-5" />}
                    className="w-full justify-center"
                  >
                    Inquire on WhatsApp
                  </GlowButton>
                  <Button
                    variant="outline"
                    href={`tel:${BUSINESS.phone}`}
                    icon={<FiPhone className="h-5 w-5" />}
                    className="w-full justify-center border-dark/20 text-dark hover:bg-dark/5"
                  >
                    Call Val
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
