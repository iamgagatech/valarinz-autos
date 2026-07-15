# Image Index — Valarinz Autos

Every image used on the site. Place real photos in `public/images/` with these **EXACT filenames**.

---

## Logo & Favicons (in `public/`)

| Filename | Dimensions | Description |
|----------|-----------|-------------|
| `favicon.svg` | Any (SVG) | Primary favicon for modern browsers |
| `favicon-16x16.png` | 16×16 | PNG favicon fallback |
| `favicon-32x32.png` | 32×32 | PNG favicon fallback |
| `apple-touch-icon.png` | 180×180 | iOS home screen icon |
| `android-chrome-192x192.png` | 192×192 | Android icon |
| `android-chrome-512x512.png` | 512×512 | Android large icon + maskable |
| `logo.svg` | Any (SVG) | Shows in navbar + footer next to "VALARINZ AUTOS" |

**Tip:** Use [realfavicongenerator.net](https://realfavicongenerator.net) to generate all favicon sizes from your master logo.

---

## Hero & Social Images

| Filename | Dimensions | Description | Where Used |
|----------|-----------|-------------|------------|
| `hero-main.jpg` | 1920×1080 | Cinematic 3/4 angle Volvo XC90, low-key lighting, wet asphalt reflection, golden-hour warmth on chrome | Home page hero (full-bleed, dark overlay, parallax) |
| `og-image.jpg` | 1200×630 | Valarinz branding + Volvo + "Lagos's Trusted Volvo Specialist" text | Open Graph / social sharing preview |

---

## Owner Photos

| Filename | Dimensions | Description | Where Used |
|----------|-----------|-------------|------------|
| `owner-portrait.jpg` | 800×800 | Valentine, warm natural light, genuine smile, showroom background | Home page WhyValarinz (rounded-full, accent border, warm-tinted grayscale) |
| `owner-full.jpg` | 1200×1600 | Valentine, full body or 3/4 portrait, arms crossed or leaning against Volvo, confident stance | About page OwnerStory (rounded-2xl, shadow) |

---

## Service Photos

| Filename | Dimensions | Description | Where Used |
|----------|-----------|-------------|------------|
| `services-sales.jpg` | 800×600 | Showroom with Volvo lineup, warm ambient lighting | Services page — Sales card |
| `services-servicing.jpg` | 800×600 | Technician working on Volvo in clean, modern workshop | Services page — Servicing card |
| `services-consultancy.jpg` | 800×600 | Val speaking with customer, warm interaction, showroom background | Services page — Consultancy card |

---

## Inventory / Car Photos

Place in `public/images/inventory/`

### Naming Convention

```
{make}-{model}-{year}-{number}.jpg
```

All lowercase, hyphens between words. Number starts at 1.

### Current Inventory Requirements

| Car | Filenames needed |
|-----|-----------------|
| 2022 Volvo XC90 T6 Inscription | `volvo-xc90-2022-1.jpg`, `volvo-xc90-2022-2.jpg`, ... |
| 2021 Volvo XC60 T5 Momentum | `volvo-xc60-2021-1.jpg`, `volvo-xc60-2021-2.jpg`, ... |
| 2023 Volvo S90 B6 AWD | `volvo-s90-2023-1.jpg`, `volvo-s90-2023-2.jpg`, ... |

### How It Works

1. Image `-1.jpg` is the primary/thumbnail (shown in cards and grid)
2. Images `-2.jpg` through `-10.jpg` appear in the detail modal carousel
3. The system auto-detects which images exist — you can have 1 or up to 10 per car
4. If no image exists, a branded placeholder with model name is shown (looks intentional)

### Recommended Specs
- **Dimensions:** 1200×900px (4:3 aspect ratio)
- **Format:** JPEG
- **File size:** Under 500KB per image
- **Angle:** 3/4 front — shows grille + side profile
- **Background:** Clean, light-colored (cream/white preferred)
- **Lighting:** Consistent across all cars

---

## Background Images (Optional)

These add visual depth to section heroes. If missing, the dark background with typography still looks good.

| Filename | Dimensions | Description | Where Used |
|----------|-----------|-------------|------------|
| `stats-bg.jpg` | 1920×1080 | Defocused showroom interior, dark ambient lighting, warm bokeh lights | Home page StatsBand |
| `contact-form-visual.jpg` | 800×1200 | Volvo detail (grille, headlight, badge), moody lighting, shallow DOF | Contact page form sidebar |

---

## Photo Guidelines

### Volvo Car Shots (Inventory)
- ✅ Clean, light-colored background (cream/white preferred)
- ✅ 3/4 front angle — shows grille + side profile
- ✅ Consistent lighting across all cars
- ✅ No clutter in frame
- ✅ No people in car shots
- ❌ Avoid harsh shadows
- ❌ Avoid busy backgrounds

### Owner/People Shots
- ✅ Natural light, not flash
- ✅ Genuine expressions — no stock-photo stiffness
- ✅ Showroom or Volvo in background for context
- ✅ Warm tones to match brand palette

### Showroom/Workshop
- ✅ Clean and organized
- ✅ Warm, inviting lighting
- ✅ If possible, subtle Volvo signage visible
- ❌ Avoid harsh fluorescent lighting

---

## Optimizing Images

Before uploading, optimize every image:

1. **Resize** to the dimensions listed above
2. **Compress** — aim for under 300KB per image
3. **Format** — Use `.jpg` for photos, `.png` only if transparency is needed
4. **Tools:**
   - [Squoosh](https://squoosh.app/) — Free, web-based
   - [TinyPNG](https://tinypng.com/) — Great for batch compression
   - [ImageOptim](https://imageoptim.com/) — Mac app

---

## Quick Checklist

- [ ] `favicon.svg` + PNG favicons + Apple/Android icons
- [ ] `logo.svg` (shows in navbar and footer)
- [ ] `hero-main.jpg` (home page hero background)
- [ ] `og-image.jpg` (social media preview)
- [ ] `owner-portrait.jpg` + `owner-full.jpg`
- [ ] `services-sales.jpg`, `services-servicing.jpg`, `services-consultancy.jpg`
- [ ] Inventory: `volvo-xc90-2022-1.jpg` (+ more angles)
- [ ] Inventory: `volvo-xc60-2021-1.jpg` (+ more angles)
- [ ] Inventory: `volvo-s90-2023-1.jpg` (+ more angles)
- [ ] All images compressed (≤500KB each)
