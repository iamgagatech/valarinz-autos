import type { BusinessInfo } from '@/types';

export const BUSINESS: BusinessInfo = {
  name: 'Valarinz Autos',
  shortName: 'Valarinz',
  tagline: "Lagos's Trusted Volvo Specialist",
  phone: '+2347040960681',
  phoneDisplay: '0704 096 0681',
  whatsapp: 'https://wa.me/2347040960681',
  whatsappMessage: "Hello Val, I'm interested in a Volvo (from website)",
  email: '',
  address: {
    street: '79B Aina Street, Ojodu',
    city: 'Ikeja',
    state: 'Lagos',
    country: 'Nigeria',
    full: '79B Aina Street, Ojodu, Ikeja, Lagos',
    mapsUrl: 'https://maps.google.com/?q=79B+Aina+Street+Ojodu+Ikeja+Lagos',
  },
  hours: {
    weekday: 'Open 24 Hours',
    weekdayDays: 'Monday – Saturday',
    sunday: '6 AM – 4 PM',
  },
  rating: { score: 4.9, count: 24, platform: 'Google Reviews' },
  yearsInBusiness: 6,
  stats: { carsSold: 200, happyKm: 1000, years: 6, reviews: 24 },
  founded: 2020,
  social: {
    instagram: 'https://www.instagram.com/valarinz01/',
    youtube: 'https://www.youtube.com/@Valarinz/',
    facebook: 'https://www.facebook.com/valarinzautos',
  },
};
