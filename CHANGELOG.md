# Changelog

## [1.0.0] — Initial Release

### Added
- Complete 5-page website (Home, Inventory, Services, About, Contact)
- 404 page with branded error state
- React 18 + TypeScript + Vite 5 + Tailwind CSS 3.4
- Full SEO: JSON-LD structured data (LocalBusiness + FAQPage + AggregateRating), meta tags, OG tags, canonical URLs
- GEO optimization: FAQPage schema, entity-rich copy, question-first headings, AI-readable business data
- Mobile-first responsive design (320px → 1440px+)
- WCAG 2.1 AA accessibility:
  - Skip-to-content link
  - Focus trap on modals and mobile menu
  - ARIA labels throughout
  - Keyboard navigation
  - `prefers-reduced-motion` respected globally
- WhatsApp floating button on every page with source tracking
- Contact form with react-hook-form validation, EmailJS integration, 30s rate limit, demo mode fallback
- Reusable InquiryForm widget for inventory pages
- Embla carousel for testimonials with autoplay and pause-on-hover
- Framer Motion scroll-reveal animations (blur + fade-up)
- Animated stat counters using requestAnimationFrame + easeOut curve
- Google Maps embed on home page and contact page
- Elegant placeholder image system (gradient cards with model badge when photos missing)
- Automatic inventory image resolution (matches `make-model-year-N.jpg` pattern)
- All content in editable data files (`src/data/`) — no code changes needed for updates

### Site Sections

**Home Page (10 sections):**
- Hero — Cinematic full-bleed background, gradient text, dual CTAs, trust signal
- TrustBar — Rating, years, support guarantee, location (marquee on mobile)
- FeaturedInventory — 3-column car grid with hover effects
- WhyValarinz — 3 glassmorphism cards + owner portrait with promise quote
- ServicesSection — 3 service cards (sales, servicing, consultancy)
- StatsBand — Dark full-bleed with 4 animated counters
- Testimonials — Embla carousel, 8 reviews, autoplay
- Location — Google Maps + contact info
- FinalCTA — Dark conversion section with glowing WhatsApp CTA

**Inventory Page:**
- Hero with trust badge
- Sticky filter bar (search, year, price, fuel, transmission)
- Responsive grid with CarCard components
- Detail modal with image carousel, specs grid, WhatsApp/Call CTAs
- Empty state with clear filters

**Services Page:**
- Hero with workshop background
- 3 alternating-layout service cards with feature checklists
- 4-step process visualization (horizontal desktop, vertical mobile)
- 6-question FAQ accordion
- Reused FinalCTA

**About Page:**
- Hero with owner photo background
- Owner story with portrait, pull quote, narrative
- 6 value cards grid
- Reused StatsBand
- Timeline with 4 milestones (2020–2026)
- Reused TestimonialsSection
- AboutCTA

**Contact Page:**
- Hero
- 3 info cards (Call, WhatsApp, Visit)
- Full contact form (2-column desktop) with validation + success state
- 8-question FAQ grid with JSON-LD schema
- Reusable InquiryForm component

### Design System
- Colors: midnight navy (#0B1622), steel blue (#1C3D5E), brass/gold (#C8923B), cool grey (#6E7480), warm cream (#F7F5F0), near-black (#060B13)
- Typography: Clash Display (headings), Inter (body), JetBrains Mono (specs/data)
- Glassmorphism on dark sections
- Glow hover on primary CTAs
- Angle dividers between contrasting sections
- No two adjacent sections look the same

### Tech
- All config files: `.prettierrc`, `.nvmrc`, `.gitignore`, `.env.example`
- Netlify `_redirects` + Vercel `vercel.json` for SPA routing
- Fontshare CDN for Clash Display
- Google Fonts for Inter + JetBrains Mono
- All component library (15 UI, 6 layout, 22 section components)
- All custom hooks (useScrollReveal, useCountUp)
- TypeScript strict mode, no `any` types
- Named exports only
- Lazy-loaded routes with Suspense

### Images
- AI-generated hero, owner, service, and OG images
- Auto-generated favicon and logo infrastructure
- Complete IMAGE-INDEX.md with specs for every image
