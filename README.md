# Nice Soaps

A mobile-first site for **Nice Soaps**, a handmade soap brand in Nairobi, Kenya.
Black-and-gold, editorial layout, real cart drawer and an in-page chat panel.

- **Tagline:** The Natural Touch
- **Stack:** Next.js 15 (App Router) · React 19 · Tailwind CSS 3 · TypeScript
- **Pages:** `/` (hub), `/shop` with collection pages (`/shop/collections/deep-clean`, `/shop/collections/glow`) and skin-need pages (`/shop/needs/sensitive-skin`, `/oily-skin`, `/moisturising`, `/fresh-and-clean`), `/range`, `/training` with class, enrolment and recorded course pages, `/gold-club`, `/bulk-orders`, `/delivery`, `/faq`, `/about`, `/contact`, `/policies` with privacy, terms and cookies pages.
- **Navigation:** every header tab, footer link and call-to-action button opens its own dedicated page. No CTA points to an on-page anchor, and sections are not repeated across pages — the home page is a hub with a page directory.

| Page | Owns |
| --- | --- |
| `/` | Hero, trust strip, page directory, Gold Club teaser, newsletter |
| `/shop` | All six featured bars, shop-by-need tiles, collection cards, how it works |
| `/shop/collections/[slug]` | Collection story, the two matching bars, gifting notes and cross-link to the other collection |
| `/shop/needs/[slug]` | Skin-need guidance and the bars recommended for that need |
| `/range` | Wider manufacturing range and bulk/custom order link |
| `/training` | Class overview, three course cards with prices, and links to each class page |
| `/training/[slug]` | One class: what you'll learn, class details, what's included, fee and enrol CTA |
| `/training/[slug]/enrol` | Enrolment form that opens WhatsApp with the request pre-filled, plus what happens next |
| `/gold-club` | How the club works and the join form |
| `/bulk-orders` | Bulk and custom quote steps, notes and request form (WhatsApp or in-site chat) |
| `/delivery` | How delivery works, all 33 delivery areas and returns |
| `/faq` | Frequently asked questions with accessible toggles |
| `/about` | Business profile, values, vision and mission, who we serve, reviews |
| `/contact` | WhatsApp ordering, catalogue links, page directory cards and site chat |
| `/policies` | Policy hub with cards for privacy, terms, delivery and cookies |
| `/policies/privacy`, `/terms`, `/cookies` | Each policy on its own page |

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
| Courses (titles, slugs, prices, durations, locations, schedules, inclusions) | `lib/products.ts` → `courses` |
| Reviews | `lib/products.ts` → `reviews` |
| FAQ questions and answers | `lib/products.ts` → `faqs` |
| Header nav links | `lib/products.ts` → `navLinks` |
| Skin-need page copy and collection page copy | `lib/catalog.ts` |
| Policy hub cards and "last updated" date | `lib/policies.ts` |
| Section copy and layout | `components/home/*.tsx` |
| Page heroes and breadcrumbs | `components/page-hero.tsx`, `components/breadcrumbs.tsx` |
| Route pages | `app/**/page.tsx` |
| Bulk quote, enrolment, Gold Club and newsletter forms | `components/bulk-quote-form.tsx`, `components/enrol-form.tsx`, `components/gold-club-form.tsx`, `components/home/newsletter.tsx` |
| Header, footer, cart drawer, chat widget | `components/*.tsx` |
| Colours, fonts, buttons, form fields | `app/globals.css`, `tailwind.config.ts` |
| Metadata, Open Graph, JSON-LD | `app/layout.tsx`, `app/page.tsx` |
| Policy copy | `app/policies/<policy>/page.tsx` |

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
- **Floating buttons:** the chat launcher opens the in-page chat; the WhatsApp icon above it opens
  the shop's WhatsApp chat (`https://wa.me/254703535552`) in a new tab. The WhatsApp icon hides
  while the chat panel is open so it never covers the conversation.
- **Chat** is a client-side demo (`components/chat-widget.tsx`) with quick replies and replies
  based on the business profile. Open it from the header, the floating button, the chat section,
  or the FAQ. Trigger it programmatically with:

  ```ts
  window.dispatchEvent(new CustomEvent("nice-soaps:chat-open", { detail: { message: "…" } }));
  ```

  `message` is sent on the visitor's behalf and answered as an order. Add `reply: "…"` to send a
  prompt that expects a different canned response (used by the bulk quote form's "Send in site
  chat" button).

  Wire the Gold Club, newsletter and quote forms to your backend or a support tool before launch.
  The enrolment form and WhatsApp quote button open WhatsApp with the details pre-filled.

---

## Accessibility and performance notes

- One `<h1>`, semantic landmarks, skip link, `aria-expanded` FAQ, labelled form fields.
- All body text is at 16px minimum; secondary text is tuned to clear ~4.5:1 on the dark background.
- Tap targets are at least 44px; motion respects `prefers-reduced-motion`.
- Artwork is inline SVG, so the page makes no image requests and stays fast on mobile data.
- `/policies`, `/policies/privacy`, `/policies/terms`, `/policies/cookies` and `/delivery` are
  linked from the footer; cart and chat use on-page UI rather than dead routes.
