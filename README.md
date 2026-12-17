# Nice Soaps

A mobile-first site for **Nice Soaps**, a handmade soap brand in Nairobi, Kenya.
Black-and-gold, editorial layout, real cart drawer and an in-page chat panel.

- **Tagline:** The Natural Touch
- **Stack:** Next.js 15 (App Router) · React 19 · Tailwind CSS 3 · TypeScript
- **Pages:** `/` (landing), `/shop`, `/training`, `/about`, `/contact`, `/policies`
- **Navigation:** each header tab opens its own page. The home page is a focused hub, so each
  section lives on one page instead of being repeated everywhere.

| Page | Owns |
| --- | --- |
| `/` | Hero, trust strip, page directory, Gold Club, newsletter |
| `/shop` | All six bars, shop-by-need tiles, collections, how it works |
| `/training` | Class and course details with prices |
| `/about` | The story, why Nice Soaps, reviews |
| `/contact` | Workshop details, chat, custom & bulk orders, FAQ |

---

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

> Windows: if PowerShell blocks `npm`, use `npm.cmd run dev`.

---

## Where to change things

Almost all content lives in two files. Edit once, it updates everywhere.

| What | File |
| --- | --- |
| Brand name, tagline, city, phone, email, address, hours, WhatsApp, Instagram, TikTok | `lib/brand.ts` |
| Products, prices, scents, badges, ingredients, stock status | `lib/products.ts` |
| Skin-need tiles ("Sensitive skin", etc.) | `lib/products.ts` → `needs` |
| Collection cards | `lib/products.ts` → `collections` |
| Courses (titles, prices, durations, locations, schedules, inclusions) | `lib/products.ts` → `courses` |
| Reviews | `lib/products.ts` → `reviews` |
| FAQ questions and answers | `lib/products.ts` → `faqs` |
| Header nav links | `lib/products.ts` → `navLinks` |
| Section copy and layout | `components/home/*.tsx` |
| Page heroes | `components/page-hero.tsx` |
| Shop, Training, About, Contact pages | `app/shop`, `app/training`, `app/about`, `app/contact` |
| Header, footer, cart drawer, chat widget | `components/*.tsx` |
| Colours, fonts, buttons, form fields | `app/globals.css`, `tailwind.config.ts` |
| Metadata, Open Graph, JSON-LD | `app/layout.tsx`, `app/page.tsx` |
| Policy copy | `app/policies/page.tsx` |

### Prices

Every price is a whole number of KES in `lib/products.ts`. They are rendered
with `formatPrice()` in `lib/brand.ts`, so `1250` becomes `KSh 1,250`.

### Photos

The page currently ships with hand-built SVG still lifes (no external image files, no network
requests):

- `components/soap-art.tsx` — product, need and collection tiles (`SoapArt`)
- `components/hero-art.tsx` — hero background (`HeroArt`)

To use real photos, replace the `<SoapArt … />` / `<HeroArt … />` elements with `next/image`:

```tsx
<Image
  src="/images/charcoal.jpg"   // put files in public/images/
  alt="Charcoal & Black Seed soap on black stone"
  fill
  sizes="(max-width: 768px) 50vw, 33vw"
  className="object-cover"
/>
```

Keep the same wrapper `className` so crops, overlays and hover zooms still work. The hero expects
roughly 16:11 landscape; product tiles expect square.

A 1200×630 Open Graph image lives at `public/images/og.jpg` (the metadata points there).

### Contact details

`lib/brand.ts` ships with literal placeholders — `[PHONE NUMBER]`, `[EMAIL ADDRESS]`,
`[WORKSHOP ADDRESS]`, and a `wa.me/254700000000` WhatsApp link. Replace them before launch.
The footer prints them as text (not `tel:` / `mailto:` links) until real values exist.

The production domain is set in two places:

- `app/layout.tsx` → `siteUrl`
- `app/page.tsx` → `site`

Change both to the live domain so canonical URLs, Open Graph tags and schema are correct.

---

## Things that are deliberately placeholders

Search for `PLACEHOLDER` in the codebase. The main ones:

- Prices, class times and schedules, review names and quotes
- Phone, email, workshop address, WhatsApp number, social links
- Policy text (have it reviewed by a Kenyan lawyer, Kenya Data Protection Act 2019)
- `price` and `sku` in the Product JSON-LD are sample values

No awards, certifications, customer counts or medical claims are made anywhere on the page.

---

## Cart and chat

- **Cart** is a real `localStorage` drawer (`nice-soaps.cart.v1`). "Send order in chat" opens the
  chat widget with the order summary pre-filled; the actual M-Pesa / card link is promised in chat.
  There is no checkout route yet.
- **Chat** is a client-side demo (`components/chat-widget.tsx`) with canned replies and quick
  replies. Open it from the header, the floating button, the chat section, or the FAQ.
  Trigger it programmatically with:

  ```ts
  window.dispatchEvent(new CustomEvent("nice-soaps:chat-open", { detail: { message: "…" } }));
  ```

  `message` is sent on the visitor's behalf and answered as an order. Add `reply: "…"` to send a
  prompt that expects a different canned response (used by the class "Enrol" buttons).

  Wire the submit handler to your backend or a support tool before launch.

---

## Accessibility and performance notes

- One `<h1>`, semantic landmarks, skip link, `aria-expanded` FAQ, labelled form fields.
- All body text is at 16px minimum; secondary text is tuned to clear ~4.5:1 on the dark background.
- Tap targets are at least 44px; motion respects `prefers-reduced-motion`.
- Artwork is inline SVG, so the page makes no image requests and stays fast on mobile data.
- `/policies` is linked from the footer; cart and chat use on-page UI rather than dead routes.
