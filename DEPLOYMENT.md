# Deployment Guide — Valarinz Autos

Step-by-step instructions for deploying to Netlify, Vercel, or manually.

---

## Option A: Netlify (Recommended — Free, Simple)

### Prerequisites
- A GitHub, GitLab, or Bitbucket account
- The website code pushed to a repository

### Steps

1. Go to [netlify.com](https://netlify.com) and sign up (free tier is sufficient)
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect your Git provider and select the repository
4. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **"Deploy site"**
6. Wait ~2 minutes for the first deploy
7. Your site is live at a Netlify subdomain (e.g., `valarinz-autos.netlify.app`)

### Custom Domain

1. In Netlify dashboard, go to **"Domain settings"**
2. Click **"Add custom domain"**
3. Enter your domain (e.g., `valarinzautos.com`)
4. Follow Netlify's DNS instructions — typically:
   - Add a `CNAME` record pointing to your Netlify subdomain
   - Or use Netlify's managed DNS (recommended: change nameservers)
5. Netlify auto-provisions a free SSL certificate via Let's Encrypt
6. Wait up to 24 hours for DNS propagation (usually 5–30 minutes)

### Environment Variables (EmailJS)

If you want the contact form to actually send emails:
1. Sign up at [emailjs.com](https://www.emailjs.com) (free tier: 200 emails/month)
2. Create a service, email template, and get your keys
3. In Netlify: **Site settings** → **Environment variables**
4. Add these variables:

| Variable | Value |
|----------|-------|
| `VITE_EMAILJS_SERVICE_ID` | Your EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | Your EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | Your EmailJS public key |

5. Redeploy the site (triggers automatically when you save env vars)

Without these, the contact form works in **demo mode** — it shows "Message sent!" but doesn't actually send an email. The WhatsApp button always works regardless.

### Automatic Deploys

After connecting Git, every push to your main branch triggers a new deploy. To update:
```bash
git add .
git commit -m "Updated content"
git push
```
Netlify builds and deploys automatically. No extra steps needed.

---

## Option B: Vercel (Also Free, Also Simple)

1. Go to [vercel.com](https://vercel.com) and sign up
2. Click **"New Project"** → import your Git repository
3. Vercel auto-detects Vite
4. Confirm settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
5. Click **"Deploy"**

### Custom Domain
1. Project Settings → **"Domains"** → **"Add domain"**
2. Follow Vercel's DNS instructions
3. SSL certificate auto-provisioned

### Environment Variables
1. Project Settings → **"Environment Variables"**
2. Add the same EmailJS variables listed in Option A
3. Redeploy

---

## Option C: Manual Deployment (Any Hosting)

### Step 1: Build
```bash
npm install
npm run build
```

This creates a `dist/` folder with everything needed.

### Step 2: Upload
Upload the entire `dist/` folder contents to your hosting provider. This works with:
- cPanel (File Manager → public_html)
- Shared hosting (FTP upload)
- Any static file server

### Step 3: SPA Configuration (Critical)

Since this is a single-page application (SPA), your server must redirect **all routes** to `index.html`. Otherwise, direct navigation to `/inventory` or `/about` will show a 404.

**Apache** — Create or edit `.htaccess` in the root:
```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

**Nginx** — Add to server block:
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### Step 4: Environment Variables

Create a `.env` file in the project root before running `npm run build`:
```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Pre-Deploy Checklist

Before going live, verify:

- [ ] All business info in `src/data/business.ts` is correct
- [ ] Phone number is current
- [ ] Business hours are accurate
- [ ] Address is correct
- [ ] Social media links are updated
- [ ] Inventory is current (mark sold cars, add new ones)
- [ ] Testimonials are up to date
- [ ] Page titles and descriptions in `src/data/seo.ts` are written for Google
- [ ] Logo and favicons are in the `public/` folder (see IMAGE-INDEX.md)
- [ ] Inventory car photos are in `public/images/inventory/`
- [ ] Test locally: `npm run build && npm run preview`
- [ ] EmailJS credentials are set (or accept demo mode for contact form)
- [ ] Domain is pointed to hosting provider

---

## Post-Deploy Verification

After deploying, check:
1. Home page loads correctly
2. Navigation works on all pages
3. WhatsApp button opens the right chat
4. Contact form submits (or shows demo success)
5. Mobile view looks correct
6. Google Maps embed loads
7. Social sharing cards work: paste URL into [opengraph.xyz](https://opengraph.xyz)
8. Test with [PageSpeed Insights](https://pagespeed.web.dev) — aim for 90+

---

## Troubleshooting

| Problem | Likely fix |
|---------|-----------|
| Blank page after deploy | Check browser console for errors. Rebuild with `npm run build` |
| 404 on page refresh | SPA redirects not configured (see Step 3 in Manual Deploy) |
| Images not showing | Check filenames match exactly (case-sensitive). Verify in `public/images/` |
| Contact form not sending | Verify EmailJS env variables are set and template IDs are correct |
| Slow loading | Optimize images to under 500KB. Run through Squoosh or TinyPNG |
| Fonts not loading | Check network tab — Fontshare CDN should be accessible |
