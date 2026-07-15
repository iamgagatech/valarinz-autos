import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { HiStar } from 'react-icons/hi';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ReviewCard } from '@/components/ui/ReviewCard';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { TESTIMONIALS } from '@/data/testimonials';
import { cn } from '@/utils/cn';

export const TestimonialsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start', slidesToScroll: 1 },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on('select', onSelect);
    onSelect();

    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <AnimatedSection>
          <SectionHeading
            title="What Our Customers Say"
            subtitle="4.9 stars from 24 Google Reviews. Real people. Real trust."
            theme="light"
          />
          <div className="mt-4 flex items-center justify-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <HiStar key={i} className="h-6 w-6 text-accent" />
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="relative mt-12">
            {/* Carousel */}
            <div ref={emblaRef} className="overflow-hidden">
              <div className="-ml-4 flex">
                {TESTIMONIALS.map((testimonial) => (
                  <div key={testimonial.name} className="min-w-0 flex-[0_0_100%] pl-4 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                    <ReviewCard
                      name={testimonial.name}
                      review={testimonial.review}
                      rating={testimonial.rating}
                      reviewerTag={testimonial.reviewerTag}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Arrow Buttons - Desktop */}
            <button
              onClick={scrollPrev}
              className="absolute -left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg border border-neutral/10 text-dark transition-colors hover:bg-light md:flex"
              aria-label="Previous review"
            >
              <FiChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={scrollNext}
              className="absolute -right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg border border-neutral/10 text-dark transition-colors hover:bg-light md:flex"
              aria-label="Next review"
            >
              <FiChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Dots */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={cn(
                  'h-2 rounded-full transition-all duration-300',
                  selectedIndex === index
                    ? 'w-8 bg-accent'
                    : 'w-2 bg-neutral/20 hover:bg-neutral/40'
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
