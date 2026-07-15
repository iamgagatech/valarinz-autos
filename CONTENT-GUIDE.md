# Content Guide — Valarinz Autos Website

This guide shows you how to update the text, images, and details on your website **without needing to code**. If you can edit a text file, you can update your site.

## Quick Overview

All the text content on your website lives in simple files inside the `src/data/` folder. Each file has a comment marking where editable content lives. You cannot break the site by editing these — at worst, the text will look wrong, and you can fix it.

## How to Edit Content

### Step 1: Open the Right File

Each part of the site has its own data file:

| File | What it controls |
|------|-----------------|
| `src/data/business.ts` | Phone number, address, hours, rating, social links |
| `src/data/navigation.ts` | Menu links in the navbar |
| `src/data/inventory.ts` | Car listings (make, model, year, price, etc.) |
| `src/data/services.ts` | Service descriptions |
| `src/data/testimonials.ts` | Customer reviews |
| `src/data/seo.ts` | Page titles and descriptions shown in Google |

### Step 2: Edit Only the Text Inside Quotes

Open the file. Find the text you want to change. Edit **ONLY** what's inside the quotation marks (`'...'` or `"..."`). Don't change anything else — no deleting commas, brackets, or curly braces.

**Example from `business.ts`:**
```typescript
phone: '+2347040960681',        // ← change this number
phoneDisplay: '0704 096 0681',  // ← change how it looks on the site
```

### Step 3: Common Updates

#### Changing Your Phone Number

1. Open `src/data/business.ts`
2. Find `phone: '+2347040960681'` and change the number
3. Find `phoneDisplay: '0704 096 0681'` and update it too
4. Find `whatsapp: 'https://wa.me/2347040960681'` and update the number
5. That's it — your phone number is now updated across the entire site

#### Changing the WhatsApp Welcome Message

1. Open `src/data/business.ts`
2. Find `whatsappMessage: "Hello Val, I'm interested in a Volvo (from website)"`
3. Edit the text inside the quotes
4. Keep `(from website)` at the end — it helps track where messages come from

#### Adding a New Car to Inventory

1. Open `src/data/inventory.ts`
2. Copy one of the existing car entries (everything from `{` to `},`)
3. Paste it above the `];` at the end
4. Edit all the details:

   | Field | What to put | Example |
   |-------|------------|---------|
   | `id` | Short unique name | `'xc90-2024'` |
   | `make` | Brand | `'Volvo'` |
   | `model` | Model name | `'XC90'` |
   | `year` | Year | `2024` |
   | `trim` | Trim level | `'T6 Inscription'` |
   | `price` | Price in Naira (no commas) | `35000000` |
   | `mileage` | Kilometers | `15000` |
   | `fuelType` | `'Petrol'`, `'Diesel'`, or `'Hybrid'` | `'Petrol'` |
   | `transmission` | `'Automatic'` or `'Manual'` | `'Automatic'` |
   | `condition` | `'Pre-Owned'` or `'New'` | `'Pre-Owned'` |
   | `exteriorColor` | Color name | `'Crystal White'` |
   | `status` | `'Available'`, `'Sold'`, or `'Reserved'` | `'Available'` |
   | `featured` | `true` (shows on home page) or `false` | `true` |
   | `description` | One sentence about the car | `'One-owner...'` |

5. Cars with `featured: true` appear on the home page
6. Cars with `status: 'Sold'` show as sold with different styling

#### Marking a Car as Sold

1. Open `src/data/inventory.ts`
2. Find the car by its `id`
3. Change `status: 'Available'` to `status: 'Sold'`
4. If it was featured, set `featured: false`

#### Updating Business Hours

1. Open `src/data/business.ts`
2. Find the `hours` section
3. Edit `weekday: 'Open 24 Hours'`
4. Edit `weekdayDays: 'Monday – Saturday'`
5. Edit `sunday: '6 AM – 4 PM'`

#### Adding a New Testimonial

1. Open `src/data/testimonials.ts`
2. Add a new line following this format:
```typescript
{ name: 'Customer Name', review: 'What they wrote...', rating: 5, reviewerTag: 'Local Guide · X reviews' },
```
3. `rating` is always between 1 and 5

#### Updating Social Media Links

1. Open `src/data/business.ts`
2. Find the `social` section:
```typescript
social: {
  instagram: 'https://www.instagram.com/valarinz01/',
  youtube: 'https://www.youtube.com/@Valarinz/',
  facebook: 'https://www.facebook.com/valarinzautos',
}
```
3. Edit the URLs. If you want to remove a social link, set it to an empty string: `''`

#### Changing Navigation Menu

1. Open `src/data/navigation.ts`
2. Each link has a `label` (what shows in the menu) and `href` (the URL path)
3. To add a page: add `{ label: 'New Page', href: '/new-page' }`
4. To remove a page: delete its line

#### Changing Page Titles (for Google)

1. Open `src/data/seo.ts`
2. Each page has a `title` and `description`
3. `title` is what shows in Google results and browser tabs
4. `description` is the summary text under the title in Google
5. Edit only the text inside quotes

#### Adding or Editing FAQ Questions

FAQ entries appear on the Services and Contact pages:
1. Open `src/data/seo.ts`
2. Find the `faq` array
3. Each FAQ has a `question` and `answer`
4. Add or edit entries following the same format

### Step 4: See Your Changes

After editing:
- **If running locally:** Save the file, the site refreshes automatically
- **If deployed:** You'll need to rebuild and redeploy (see [DEPLOYMENT.md](DEPLOYMENT.md))

## Adding Images

Images go in `public/images/`. See [IMAGE-INDEX.md](public/images/IMAGE-INDEX.md) for the complete list.

### Logo & Favicons
Drop these files directly in the `public/` folder:
- `favicon.svg` — SVG favicon (best format)
- `favicon-16x16.png` and `favicon-32x32.png` — PNG fallbacks
- `apple-touch-icon.png` — iOS home screen icon (180×180px)
- `android-chrome-192x192.png` and `android-chrome-512x512.png` — Android icons
- `logo.svg` — Shows in the navbar and footer next to "VALARINZ AUTOS"

The site works fine without them — it just uses the text-only logo. When you add `logo.svg`, it appears automatically.

### Inventory Car Photos
Place in `public/images/inventory/`. Name them exactly like this:

```
{make}-{model}-{year}-{number}.jpg
```

Examples:
```
volvo-xc90-2022-1.jpg    # Main photo
volvo-xc90-2022-2.jpg    # Second angle
volvo-xc90-2022-3.jpg    # Third angle
volvo-xc60-2021-1.jpg
volvo-s90-2023-1.jpg
```

The system automatically matches car names to images. If no image exists, a placeholder with the model name appears — it looks intentional, not broken.

**Recommended:** 1200×900px, JPEG, under 500KB per image. You can have up to 10 photos per car (just keep numbering: -1, -2, -3...).

## Need Help?

This system was designed so you can keep your site current without depending on a developer. If something is unclear or breaks, reach out to your developer or contact Val directly.
