export interface NavLink {
  label: string;
  href: string;
}

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  trim?: string;
  price: number;
  mileage: number;
  fuelType: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
  transmission: 'Automatic' | 'Manual';
  condition: 'Pre-Owned' | 'New';
  exteriorColor: string;
  status: 'Available' | 'Sold' | 'Reserved';
  image?: string;
  description: string;
  featured: boolean;
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  link: string;
  linkLabel: string;
  isExternal?: boolean;
}

export interface Testimonial {
  name: string;
  review: string;
  rating: number;
  reviewerTag?: string;
  response?: string;
}

export interface BusinessAddress {
  street: string;
  city: string;
  state: string;
  country: string;
  full: string;
  mapsUrl: string;
}

export interface BusinessHours {
  weekday: string;
  weekdayDays: string;
  sunday: string;
}

export interface BusinessRating {
  score: number;
  count: number;
  platform: string;
}

export interface BusinessStats {
  carsSold: number;
  happyKm: number;
  years: number;
  reviews: number;
}

export interface BusinessInfo {
  name: string;
  shortName: string;
  tagline: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  address: BusinessAddress;
  hours: BusinessHours;
  rating: BusinessRating;
  yearsInBusiness: number;
  stats: BusinessStats;
  founded: number;
  social: Record<string, string>;
}

export interface SEOPage {
  title: string;
  description: string;
}
