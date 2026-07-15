# Valarinz Autos

Lagos's most trusted Volvo specialist — car sales, servicing, and maintenance consultancy. 4.9★ from 24 Google Reviews.

## Tech Stack

React 18 · TypeScript · Vite 5 · Tailwind CSS 3.4 · Framer Motion · Embla Carousel · React Hook Form · EmailJS

## Quick Start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview production build
```

## Project Structure

```
valarinz-autos/
├── index.html                  # SEO entry (JSON-LD, meta, OG tags)
├── public/
│   ├── manifest.json
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/                 # All site images (see IMAGE-INDEX.md)
├── src/
│   ├── main.tsx                # React entry
│   ├── App.tsx                 # Router + providers
│   ├── index.css               # Tailwind + globals + animations
│   ├── vite-env.d.ts           # Vite env type declarations
│   ├── types/
│   │   └── index.ts            # All TypeScript interfaces
│   ├── data/                   # Content data files
│   │   ├── business.ts         # Business info (phone, address, hours, rating)
│   │   ├── navigation.ts       # Nav links
│   │   ├── inventory.ts        # Car inventory
│   │   ├── services.ts         # Service offerings
│   │   ├── testimonials.ts     # Customer reviews
│   │   └── seo.ts              # Page titles + descriptions + FAQ
│   ├── hooks/
│   │   ├── useScrollReveal.ts  # Scroll animation trigger
│   │   └── useCountUp.ts       # Animated number counter
│   ├── utils/
│   │   ├── cn.ts               # Classname utility
│   │   ├── formatPhone.ts      # Phone formatting + WhatsApp URL
│   │   └── carImages.ts        # Inventory image path resolver
│   ├── components/
│   │   ├── layout/             # Navbar, Footer, MainLayout, PageHeader, SkipToContent, ErrorBoundary
│   │   ├── ui/                 # Button, GlowButton, GlassCard, SectionHeading, Badge, AnimatedSection, Modal, PlaceholderImg, WhatsAppFloat, AngleDivider, TrustBadge, StatsCounter, ReviewCard, BackToTop, ScrollToTop, PageLoading
│   │   ├── home/               # HeroSection, TrustBar, FeaturedInventory, WhyValarinz, ServicesSection, StatsBand, TestimonialsSection, LocationSection, FinalCTA
│   │   ├── inventory/          # CarCard, CarFilter, CarDetailModal, InventoryHero, NoResults
│   │   ├── services/           # ServiceDetailCard, ProcessSteps, ServicesHero, ServiceFAQ
│   │   ├── about/              # AboutHero, OwnerStory, ValuesGrid, Timeline, AboutCTA
│   │   └── contact/            # ContactHero, ContactForm, ContactInfo, ContactFAQ, InquiryForm
│   └── pages/
│       ├── HomePage.tsx
│       ├── InventoryPage.tsx
│       ├── ServicesPage.tsx
│       ├── AboutPage.tsx
│       ├── ContactPage.tsx
│       └── NotFoundPage.tsx
├── .env.example                # Environment variables
├── .gitignore
├── .prettierrc
├── .nvmrc
├── _redirects                  # Netlify SPA config
├── vercel.json                 # Vercel SPA config
├── README.md
├── CONTENT-GUIDE.md            # How non-developers update content
├── DEPLOYMENT.md               # Step-by-step deployment
├── CHANGELOG.md
└── public/images/IMAGE-INDEX.md # Every image documented
```

## Key Features

- **SEO Optimized:** JSON-LD structured data, meta tags, OG tags, sitemap, canonical URLs
- **GEO Optimized:** AI-readable entity coverage, question-first headings, FAQ schema
- **Mobile-First:** 80%+ traffic assumption, 44px touch targets, responsive all breakpoints
- **Accessible:** WCAG 2.1 AA, skip-to-content, focus trap, ARIA labels, prefers-reduced-motion
- **Performant:** Lazy routes, chunk splitting, lazy images, font-display swap
- **Convertible:** WhatsApp float on every page, multiple CTAs per page, social proof prominent
- **Content-Editable:** All text in `src/data/` files. Non-developers can update content by editing plain text.

## Pages

| Page | Route | Sections |
|------|-------|----------|
| Home | `/` | Hero, TrustBar, FeaturedInventory, WhyValarinz, Services, StatsBand, Testimonials, Location, FinalCTA |
| Inventory | `/inventory` | Hero, Filter, Car Grid, Detail Modal |
| Services | `/services` | Hero, 3 Service Cards, Process Steps, FAQ, FinalCTA |
| About | `/about` | Hero, Owner Story, Values, Stats, Timeline, Testimonials, CTA |
| Contact | `/contact` | Hero, Info Cards, Contact Form, FAQ (JSON-LD) |
| 404 | `/*` | Branded error page |

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| **Primary** | `#0B1622` (midnight navy) | Dark backgrounds, text |
| **Secondary** | `#1C3D5E` (steel blue) | Gradients, accents |
| **Accent** | `#C8923B` (brass/gold) | CTAs, highlights, icons |
| **Neutral** | `#6E7480` (cool grey) | Body text, muted elements |
| **Light** | `#F7F5F0` (warm cream) | Light backgrounds |
| **Dark** | `#060B13` (near-black) | Deep backgrounds |

| Font | Weight | Usage |
|------|--------|-------|
| Clash Display | 500, 600, 700 | Headings |
| Inter | 400, 500, 600 | Body text |
| JetBrains Mono | 400, 500 | Specs, data |

## Contact

- **Phone:** 0704 096 0681
- **WhatsApp:** [Chat with Val](https://wa.me/2347040960681)
- **Address:** 79B Aina Street, Ojodu, Ikeja, Lagos
- **Hours:** Mon–Sat Open 24 Hours · Sun 6AM–4PM
- **Instagram:** [@valarinz01](https://www.instagram.com/valarinz01/)
- **YouTube:** [@Valarinz](https://www.youtube.com/@Valarinz/)
- **Facebook:** [valarinzautos](https://www.facebook.com/valarinzautos)

## License

Private — Valarinz Autos. All rights reserved.
