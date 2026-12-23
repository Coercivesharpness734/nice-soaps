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
| `/shop` | All six featured bars, shop-by-need tiles, collections, wider manufacturing range, how it works |
| `/training` | Class and course details with prices |
| `/about` | Business profile, vision and mission, who we serve, reviews |
| `/contact` | WhatsApp ordering, delivery and order updates, chat, custom & bulk orders, FAQ |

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
| Brand name, tagline, city, hours, WhatsApp number, WhatsApp catalogue link | `lib/brand.ts` |
| Business profile: values, about copy, vision, mission, manufacturing range, who we serve, delivery areas | `lib/profile.ts` |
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

WhatsApp ordering comes from the Nice Soaps Business Profile and FAQ:

- WhatsApp orders: `https://wa.me/254703535552` (`+254 703 535552`)
- WhatsApp product catalogue: `https://wa.me/c/254703535552`

A separate phone number, email address, physical workshop address and social profiles were not
provided, so the site does not show them. Add them to `lib/brand.ts` and the header, footer and
contact page if they become available. The delivery areas and FAQ answers live in `lib/profile.ts`
and `lib/products.ts`.

The production domain is set in two places:

- `app/layout.tsx` → `siteUrl`
- `app/page.tsx` → `site`

Change both to the live domain so canonical URLs, Open Graph tags and schema are correct.

---

## Things that are deliberately placeholders

Search for `PLACEHOLDER` in the codebase. The main ones:

- Product names, prices and ingredients, and the six featured bars
- Class prices, times, schedules and locations
- Review names and quotes
- Policy text (have it reviewed by a Kenyan lawyer, Kenya Data Protection Act 2019)
- `price`, `sku` and `site` in the Product / LocalBusiness JSON-LD
- Production domain (`nicesoaps.co.ke`)

No awards, certifications, customer counts or medical claims are made anywhere on the page.

---

## Cart and chat

- **Cart** is a real `localStorage` drawer (`nice-soaps.cart.v1`). "Order on WhatsApp" opens the
  WhatsApp chat with the order summary pre-filled; "Send order in chat" opens the chat widget with
  the same summary. There is no online checkout or payment step on the site — availability,
  delivery and payment are confirmed in WhatsApp or chat.
- **Chat** is a client-side demo (`components/chat-widget.tsx`) with quick replies and replies
  based on the business profile. Open it from the header, the floating button, the chat section,
  or the FAQ. Trigger it programmatically with:

  ```ts
  window.dispatchEvent(new CustomEvent("nice-soaps:chat-open", { detail: { message: "…" } }));
  ```

  `message` is sent on the visitor's behalf and answered as an order. Add `reply: "…"` to send a
  prompt that expects a different canned response (used by the class "Enrol" buttons and the
  bulk quote button).

  Wire the submit handler to your backend or a support tool before launch.

---

## Accessibility and performance notes

- One `<h1>`, semantic landmarks, skip link, `aria-expanded` FAQ, labelled form fields.
- All body text is at 16px minimum; secondary text is tuned to clear ~4.5:1 on the dark background.
- Tap targets are at least 44px; motion respects `prefers-reduced-motion`.
- Artwork is inline SVG, so the page makes no image requests and stays fast on mobile data.
- `/policies` is linked from the footer; cart and chat use on-page UI rather than dead routes.
