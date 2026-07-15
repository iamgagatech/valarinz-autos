import { useState, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { InventoryHero } from '@/components/inventory/InventoryHero';
import { CarFilter } from '@/components/inventory/CarFilter';
import { CarCard } from '@/components/inventory/CarCard';
import { CarDetailModal } from '@/components/inventory/CarDetailModal';
import { NoResults } from '@/components/inventory/NoResults';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { INVENTORY } from '@/data/inventory';
import { SEO } from '@/data/seo';
import type { Car } from '@/types';

export const InventoryPage = () => {
  const [filteredCars, setFilteredCars] = useState<Car[]>(INVENTORY);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterKey, setFilterKey] = useState(0);

  const handleFilter = useCallback((cars: Car[]) => {
    setFilteredCars(cars);
  }, []);

  const handleViewDetails = useCallback((car: Car) => {
    setSelectedCar(car);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedCar(null);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilterKey((prev) => prev + 1);
    setFilteredCars(INVENTORY);
  }, []);

  return (
    <>
      <Helmet>
        <title>{SEO.inventory?.title || 'Volvo Inventory — Valarinz Autos Lagos'}</title>
        <meta
          name="description"
          content={SEO.inventory?.description || 'Browse our curated inventory of pre-owned Volvo cars for sale in Lagos.'}
        />
      </Helmet>

      <InventoryHero />

      <section className="bg-white">
        <CarFilter key={filterKey} cars={INVENTORY} onFilter={handleFilter} />

        <div className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16">
          {filteredCars.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCars.map((car, index) => (
                <AnimatedSection key={car.id} delay={index * 0.1}>
                  <CarCard
                    car={car}
                    variant="grid"
                    onViewDetails={handleViewDetails}
                  />
                </AnimatedSection>
              ))}
            </div>
          ) : (
            <NoResults onClearFilters={handleClearFilters} />
          )}
        </div>
      </section>

      <CarDetailModal
        car={selectedCar}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};
