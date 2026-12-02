# JAABOOK

A simple static online bookstore for author **Jeremiah A.A. Kwame Asomaning Jr.**, selling his own published books (physical + digital). No backend, no database, no customer login, no admin panel, no online payments — orders go via WhatsApp. Mobile-first for Ghana customers.

## Stack

- **Next.js 16.4.6** (App Router, TypeScript)
- **Tailwind CSS v4** (with `@tailwindcss/turbopack`)
- **Static Export** via `output: "export"` and `images: { unoptimized: true }`
- **Turbopack** for fast development builds

## Project Structure

```
jaabook/
├── public/
│   ├── images/
│   │   ├── books/           # Book cover images (6 covers)
│   │   ├── og-default.jpg   # Open Graph / social sharing image
│   │   └── hero-pattern.svg # Hero background pattern
│   ├── favicon.ico
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   └── manifest.json        # PWA manifest
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── page.tsx         # Home page
│   │   ├── books/           # Books listing + detail pages
│   │   ├── cart/            # Cart & checkout page
│   │   ├── about/           # About the author
│   │   └── contact/         # Contact page
│   ├── components/          # React components
│   ├── lib/                 # Utility functions (cart, whatsapp, books)
│   ├── config/              # Site configuration
│   └── types/               # TypeScript types
├── data/
│   └── books.json           # Book catalog (edit this to manage books)
└── next.config.ts           # Next.js configuration
```

## Pages

| Page | Path | Description |
|------|------|-------------|
| Home | `/` | Hero, featured books, author intro, CTA |
| Books | `/books` | Grid with search + format filter (All / Physical / Digital) |
| Book Detail | `/books/[slug]` | Cover, description, price, format selector, add to cart |
| Cart / Checkout | `/cart` | Cart items, quantity, format switch, WhatsApp order flow |
| About | `/about` | Author bio + story |
| Contact | `/contact` | WhatsApp, phone, email, social links, delivery info |

## Ordering Flow (WhatsApp)

1. Customer adds books to cart (stored in `localStorage` under key `jaabook-cart`)
2. On `/cart`, customer fills name, phone, and delivery location (required only if physical books in cart)
3. Clicking **"Send Order on WhatsApp"** builds a pre-filled message and opens `https://wa.me/<number>?text=<encoded>`
4. Confirmation screen appears; cart clears after 1 second

## Configuration

### WhatsApp Number

Edit `src/config/site.ts`:

```ts
export const siteConfig = {
  whatsappNumber: "233595619329",  // Digits only, no + or spaces
  phoneNumber: "+233 59 561 9329", // Display format
  // ...
};
```

**Important:** The `whatsappNumber` must be digits only (country code + number, no `+`, no spaces). The `phoneNumber` is for display only.

### Email Addresses

Edit `src/config/site.ts`:

```ts
export const siteConfig = {
  email: "nfraidtiai@gmail.com",
  alternateEmail: "Jmcinitiative@gmail.com",
  // ...
};
```

### Delivery Areas

Edit `src/config/site.ts`:

```ts
export const siteConfig = {
  deliveryAreas: "Greater Accra Region, Ghana",
  // ...
};
```

### Currency

Edit `src/config/site.ts`:

```ts
export const siteConfig = {
  currency: "GH₵",
  // ...
};
```

## Managing Books

Edit `data/books.json`. Each book has:

```json
{
  "id": "unique-id",
  "slug": "url-friendly-slug",
  "title": "Book Title",
  "author": "Jeremiah A.A. Kwame Asomaning Jr.",
  "price": 85,
  "format": "both",           // "physical" | "digital" | "both"
  "coverImage": "/images/books/cover-filename.jpg",
  "description": "Book description...",
  "available": true
}
```

**Cover images:** Place JPEG files in `public/images/books/` and reference them in `coverImage` (e.g., `/images/books/my-cover.jpg`). Recommended size: 400×600px.

### Format Options

| Format | Behavior |
|--------|----------|
| `"physical"` | Physical book only; delivery location required at checkout |
| `"digital"` | Digital only (ebook/PDF); no delivery location needed |
| `"both"` | Customer chooses format in cart; delivery location required only if physical selected |

## Development

```bash
# Install dependencies
npm install

# Run dev server with Turbopack
npm run dev

# Run production build (static export to /out)
npm run build

# Preview static build locally
npm run start

# Lint
npm run lint
```

## Deployment

### Static Hosting (Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.)

1. Run `npm run build` — outputs to `out/`
2. Deploy the `out/` folder to your static host
3. Configure redirects for SPA-like behavior (optional, since all routes are pre-rendered)

**Netlify example:**  
Build command: `npm run build`  
Publish directory: `out`

**Vercel example:**  
Framework preset: Next.js (Static Export)  
Output directory: `out`

### Important Notes

- `next.config.ts` has `output: "export"` and `images: { unoptimized: true }` for static hosting compatibility
- All images must be in `public/` (no `next/image` optimization at build time)
- No server-side functions — fully static
- The `metadataBase` in `layout.tsx` is set to `https://jaabook.com` — update for your domain

## Design System

### Colors (Tailwind CSS v4 theme tokens)

```css
--color-brown: #382418;       /* Primary dark */
--color-brown-light: #5a3d2a; /* Medium */
--color-brown-dark: #1f140c;  /* Darker */
--color-cream: #F2E8DA;       /* Background */
--color-cream-dark: #E8DCC8;  /* Borders/cards */
--color-baby-blue: #BEC5FF;   /* Accent */
```

### Typography

- **Headings:** Playfair Display (serif) — `--font-playfair`
- **Body:** Inter (sans-serif) — `--font-inter`

### Custom Classes (in `globals.css`)

| Class | Purpose |
|-------|---------|
| `.btn` | Base button |
| `.btn-primary` | Brown button, cream text |
| `.btn-secondary` | Cream button, brown text |
| `.btn-outline` | Outlined brown button |
| `.btn-whatsapp` | Green WhatsApp button |
| `.card` | Card container |
| `.input` | Form input |
| `.label` | Form label |
| `.badge` / `.badge-physical` / `.badge-digital` / `.badge-both` | Format badges |
| `.container-custom` | Max-width container |
| `.section` | Section spacing |

## Accessibility & SEO

- Semantic HTML5 (`<main>`, `<section>`, `<article>`, `<nav>`, `<header>`, `<footer>`)
- ARIA labels on interactive elements
- Color contrast meets WCAG AA
- Focus-visible outlines
- Meta tags: title, description, keywords, Open Graph, Twitter Card
- `robots` meta for indexing
- Sitemap not generated (add if needed for many pages)

## License

MIT — feel free to use for your own bookstore.

---

**Built with ❤️ for JAABOOK**