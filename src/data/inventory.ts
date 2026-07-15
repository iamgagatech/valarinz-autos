import type { Car } from '@/types';

export const INVENTORY: Car[] = [
  {
    id: 'xc90-2022',
    make: 'Volvo',
    model: 'XC90',
    year: 2022,
    trim: 'T6 Inscription',
    price: 28000000,
    mileage: 45000,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    condition: 'Pre-Owned',
    exteriorColor: 'Onyx Black',
    status: 'Available',
    featured: true,
    description:
      'Immaculate XC90 T6 with full service history. Panoramic roof, Nappa leather, 360 camera. Val-inspected and guaranteed.',
  },
  {
    id: 'xc60-2021',
    make: 'Volvo',
    model: 'XC60',
    year: 2021,
    trim: 'T5 Momentum',
    price: 22000000,
    mileage: 38000,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    condition: 'Pre-Owned',
    exteriorColor: 'Denim Blue',
    status: 'Available',
    featured: true,
    description:
      'One-owner XC60. Scandinavian luxury meets Lagos practicality.',
  },
  {
    id: 's90-2023',
    make: 'Volvo',
    model: 'S90',
    year: 2023,
    trim: 'B6 AWD',
    price: 32000000,
    mileage: 12000,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    condition: 'Pre-Owned',
    exteriorColor: 'Platinum Grey',
    status: 'Available',
    featured: true,
    description:
      'Nearly-new S90 executive sedan. Mild hybrid, Bowers & Wilkins audio. Showroom condition.',
  },
];

export const getFeaturedCars = (): Car[] =>
  INVENTORY.filter((c) => c.featured && c.status === 'Available');
