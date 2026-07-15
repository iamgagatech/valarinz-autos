import { useState, useMemo, useCallback, useEffect } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import type { Car } from '@/types';

interface CarFilterProps {
  cars: Car[];
  onFilter: (filtered: Car[]) => void;
}

interface FilterState {
  search: string;
  year: string;
  priceRange: string;
  fuelType: string;
  transmission: string;
}

const initialFilters: FilterState = {
  search: '',
  year: '',
  priceRange: '',
  fuelType: '',
  transmission: '',
};

const yearOptions = [
  { value: '', label: 'All Years' },
  { value: '2024', label: '2024' },
  { value: '2023', label: '2023' },
  { value: '2022', label: '2022' },
  { value: '2021', label: '2021' },
  { value: '2020', label: '2020+' },
];

const priceOptions = [
  { value: '', label: 'All Prices' },
  { value: 'under15', label: 'Under ₦15M' },
  { value: '15to25', label: '₦15M – ₦25M' },
  { value: '25to35', label: '₦25M – ₦35M' },
  { value: 'over35', label: '₦35M+' },
];

const fuelOptions = [
  { value: '', label: 'All Fuel Types' },
  { value: 'Petrol', label: 'Petrol' },
  { value: 'Diesel', label: 'Diesel' },
  { value: 'Hybrid', label: 'Hybrid' },
  { value: 'Electric', label: 'Electric' },
];

const transmissionOptions = [
  { value: '', label: 'All Transmissions' },
  { value: 'Automatic', label: 'Automatic' },
  { value: 'Manual', label: 'Manual' },
];

export const CarFilter = ({ cars, onFilter }: CarFilterProps) => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const activeFilterCount = useMemo(() => {
    return Object.values(filters).filter((v) => v !== '').length;
  }, [filters]);

  const handleChange = useCallback(
    (key: keyof FilterState, value: string) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const clearFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const searchable = `${car.make} ${car.model} ${car.trim || ''} ${car.exteriorColor}`.toLowerCase();
        if (!searchable.includes(searchLower)) return false;
      }

      // Year filter
      if (filters.year) {
        if (filters.year === '2020') {
          if (car.year < 2020) return false;
        } else {
          if (car.year !== parseInt(filters.year)) return false;
        }
      }

      // Price range filter
      if (filters.priceRange) {
        switch (filters.priceRange) {
          case 'under15':
            if (car.price >= 15000000) return false;
            break;
          case '15to25':
            if (car.price < 15000000 || car.price >= 25000000) return false;
            break;
          case '25to35':
            if (car.price < 25000000 || car.price >= 35000000) return false;
            break;
          case 'over35':
            if (car.price < 35000000) return false;
            break;
        }
      }

      // Fuel type filter
      if (filters.fuelType && car.fuelType !== filters.fuelType) return false;

      // Transmission filter
      if (filters.transmission && car.transmission !== filters.transmission) return false;

      return true;
    });
  }, [cars, filters]);

  useEffect(() => {
    onFilter(filteredCars);
  }, [filteredCars, onFilter]);

  return (
    <div className="sticky top-16 z-30 border-b border-neutral/10 bg-white py-4 md:top-[72px]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative w-full md:w-auto">
            <FiSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral/40" />
            <input
              type="text"
              placeholder="Search models..."
              value={filters.search}
              onChange={(e) => handleChange('search', e.target.value)}
              className="h-11 w-full rounded-xl border border-neutral/10 bg-light pl-10 pr-4 font-inter text-sm text-dark placeholder:text-neutral/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 md:w-48"
            />
          </div>

          {/* Year */}
          <select
            value={filters.year}
            onChange={(e) => handleChange('year', e.target.value)}
            className="h-11 rounded-xl border border-neutral/10 bg-light px-4 font-inter text-sm text-dark focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          >
            {yearOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Price Range */}
          <select
            value={filters.priceRange}
            onChange={(e) => handleChange('priceRange', e.target.value)}
            className="h-11 rounded-xl border border-neutral/10 bg-light px-4 font-inter text-sm text-dark focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          >
            {priceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Fuel Type */}
          <select
            value={filters.fuelType}
            onChange={(e) => handleChange('fuelType', e.target.value)}
            className="hidden h-11 rounded-xl border border-neutral/10 bg-light px-4 font-inter text-sm text-dark focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 lg:block"
          >
            {fuelOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Transmission */}
          <select
            value={filters.transmission}
            onChange={(e) => handleChange('transmission', e.target.value)}
            className="hidden h-11 rounded-xl border border-neutral/10 bg-light px-4 font-inter text-sm text-dark focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 lg:block"
          >
            {transmissionOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Active filters badge & clear */}
          {activeFilterCount > 0 && (
            <button
              onClick={clearFilters}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-accent/20 bg-accent/10 px-4 font-inter text-sm font-medium text-accent transition-colors hover:bg-accent/20"
            >
              <span>{activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''}</span>
              <FiX className="h-4 w-4" />
            </button>
          )}

          {/* Results count */}
          <div className="ml-auto hidden font-inter text-sm text-neutral md:block">
            Showing {filteredCars.length} of {cars.length} vehicles
          </div>
        </div>

        {/* Mobile results count */}
        <p className="mt-3 font-inter text-sm text-neutral md:hidden">
          Showing {filteredCars.length} of {cars.length} vehicles
        </p>
      </div>
    </div>
  );
};
