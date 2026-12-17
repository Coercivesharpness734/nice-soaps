export type ArtVariant =
  | "charcoal"
  | "honey"
  | "lavender"
  | "neem"
  | "milk"
  | "clay"
  | "bundle";

export type Collection = "deep-clean" | "glow" | "classic";

export type Product = {
  id: string;
  slug: string;
  name: string;
  number: string;
  scent: string;
  note: string;
  collection: Collection;
  needs: string[];
  price: number; // whole KES — [PLACEHOLDER]
  compareAt?: number;
  art: ArtVariant;
  badge?: string;
  ingredients: string[];
  stockStatus: "in-stock" | "low-stock" | "sold-out";
};

export const products: Product[] = [
  {
    id: "p_deepclean_01",
    slug: "charcoal-and-black-seed",
    name: "Charcoal & Black Seed",
    number: "Deep Clean No. 01",
    scent: "Smoky · resinous",
    note: "Deep clean, quiet finish",
    collection: "deep-clean",
    needs: ["Oily", "Fresh & clean"],
    price: 1250, // [PLACEHOLDER]
    art: "charcoal",
    badge: "Best seller",
    ingredients: ["Activated charcoal", "Black seed oil", "Shea butter", "Olive oil"],
    stockStatus: "in-stock",
  },
  {
    id: "p_glow_02",
    slug: "honey-turmeric-and-oat",
    name: "Honey, Turmeric & Oat",
    number: "Glow No. 02",
    scent: "Warm · sweet",
    note: "Soft, brightening, gentle",
    collection: "glow",
    needs: ["Moisturising", "Sensitive"],
    price: 1350, // [PLACEHOLDER]
    art: "honey",
    badge: "New",
    ingredients: ["Raw honey", "Turmeric", "Colloidal oat", "Shea butter"],
    stockStatus: "in-stock",
  },
  {
    id: "p_shea_lavender",
    slug: "shea-and-lavender",
    name: "Shea & Lavender",
    number: "Classic No. 03",
    scent: "Floral · calm",
    note: "The one before bed",
    collection: "classic",
    needs: ["Sensitive", "Moisturising"],
    price: 1200, // [PLACEHOLDER]
    art: "lavender",
    ingredients: ["Shea butter", "Lavender buds", "Sweet almond oil", "Kaolin clay"],
    stockStatus: "in-stock",
  },
  {
    id: "p_neem_tea_tree",
    slug: "neem-and-tea-tree",
    name: "Neem & Tea Tree",
    number: "Deep Clean No. 04",
    scent: "Herbal · clean",
    note: "For skin that runs hot",
    collection: "deep-clean",
    needs: ["Oily", "Fresh & clean"],
    price: 1300, // [PLACEHOLDER]
    art: "neem",
    ingredients: ["Neem leaf", "Tea tree", "Castor oil", "Green clay"],
    stockStatus: "low-stock",
  },
  {
    id: "p_goat_milk",
    slug: "goat-milk-and-calendula",
    name: "Goat Milk & Calendula",
    number: "Classic No. 05",
    scent: "Milky · soft",
    note: "Gentle enough for winter",
    collection: "classic",
    needs: ["Sensitive"],
    price: 1350, // [PLACEHOLDER]
    art: "milk",
    ingredients: ["Goat milk", "Calendula petals", "Shea butter", "Rice bran oil"],
    stockStatus: "in-stock",
  },
  {
    id: "p_rose_clay",
    slug: "rose-clay-and-vetiver",
    name: "Rose Clay & Vetiver",
    number: "Glow No. 06",
    scent: "Earthy · mineral",
    note: "Grounded, a little smoky",
    collection: "glow",
    needs: ["Moisturising", "Fresh & clean"],
    price: 1400, // [PLACEHOLDER]
    art: "clay",
    ingredients: ["Rose clay", "Vetiver", "Shea butter", "Avocado oil"],
    stockStatus: "in-stock",
  },
];

export const needs = [
  {
    label: "Sensitive skin",
    note: "Milk, oat, calendula",
    art: "milk" as ArtVariant,
    href: "#shop",
  },
  {
    label: "Oily skin",
    note: "Charcoal, neem, clay",
    art: "charcoal" as ArtVariant,
    href: "#shop",
  },
  {
    label: "Moisturising",
    note: "Shea, honey, almond",
    art: "honey" as ArtVariant,
    href: "#shop",
  },
  {
    label: "Fresh & clean",
    note: "Tea tree, vetiver",
    art: "neem" as ArtVariant,
    href: "#shop",
  },
] as const;

export const collections = [
  {
    key: "deep-clean",
    number: "01",
    title: "The Deep Clean Collection",
    copy: "Charcoal, neem and black seed. Deep clean, quiet finish, no tightness afterwards.",
    art: "charcoal" as ArtVariant,
    cta: "Shop the Deep Clean collection",
    href: "#shop",
    gold: false,
  },
  {
    key: "glow",
    number: "02",
    title: "The Glow Collection",
    copy: "Honey, turmeric, oat and shea — boxed as gift sets, with a hand-written note.",
    art: "bundle" as ArtVariant,
    cta: "Shop gift sets",
    href: "#shop",
    gold: true,
  },
] as const;

export type Course = {
  id: string;
  title: string;
  level: string;
  price: number; // [PLACEHOLDER]
  summary: string;
  duration: string;
  where: string;
  schedule: string;
  format: "live" | "recorded";
  includes: string[];
};

// [PLACEHOLDER] Class times, formats and schedules are sample content.
export const courses: Course[] = [
  {
    id: "c_live",
    title: "Cold-Process Soap Making — Live",
    level: "Beginner",
    price: 6500, // [PLACEHOLDER]
    summary:
      "The full cold-process method in one practical day, from lye safety to a wrapped bar.",
    duration: "1 day · 10:00–16:00 EAT",
    where: "Westlands, Nairobi or online",
    schedule: "Saturdays · runs monthly",
    format: "live",
    includes: ["Lye-safety walkthrough", "All oils and moulds", "Four bars to take home"],
  },
  {
    id: "c_recorded",
    title: "The Soap Maker's Course",
    level: "Beginner to intermediate",
    price: 4800, // [PLACEHOLDER]
    summary:
      "Make your first bars at your own pace, with the full method broken into short lessons.",
    duration: "12 lessons · self-paced",
    where: "Online · start anytime",
    schedule: "Access opens after payment",
    format: "recorded",
    includes: ["Signed video links", "Ask-the-instructor threads", "Certificate on completion"],
  },
  {
    id: "c_milk",
    title: "Milk, Honey & Colour",
    level: "Intermediate",
    price: 5200, // [PLACEHOLDER]
    summary:
      "A half-day for makers ready to move beyond a plain bar into milk, honey and natural colour.",
    duration: "Half day · 14:00–17:00 EAT",
    where: "Westlands, Nairobi",
    schedule: "Selected Saturday afternoons",
    format: "live",
    includes: ["Milk soap method", "Natural colourants", "Starter kit included"],
  },
];

export const reviews = [
  {
    quote:
      "The charcoal bar is the first soap that hasn't left my skin tight. I ordered three more the same week.",
    name: "Wanjiru M.",
    city: "Nairobi",
    product: "Charcoal & Black Seed",
  },
  {
    quote:
      "I bought the Glow set for my mother and ended up keeping it. The honey bar is beautiful, and the wrapping felt like a gift.",
    name: "Achieng O.",
    city: "Kisumu",
    product: "The Glow Collection",
  },
  {
    quote:
      "I did the live class on a Saturday. Came home with four bars and far more confidence than I expected.",
    name: "Farah A.",
    city: "Mombasa",
    product: "Soap-making class",
  },
] as const;

export const faqs = [
  {
    q: "How long does delivery take?",
    a: "Nairobi usually takes 1–2 working days. The rest of Kenya takes 2–4 working days. You'll get an SMS and an email each time your order moves.",
  },
  {
    q: "How can I pay?",
    a: "M-Pesa or card at checkout. Payments are confirmed by the provider before your order is marked paid — we never see or store your card number.",
  },
  {
    q: "Will it suit sensitive skin?",
    a: "Our unscented oat and goat milk bars are the gentlest place to start. If you're unsure, message us with what your skin does and we'll point you to one bar.",
  },
  {
    q: "Can I return an order?",
    a: "Unused, unopened bars can be returned within 14 days. If a bar arrives damaged, message us a photo and we'll replace it. See delivery and returns for the full policy.",
  },
  {
    q: "How does the training work?",
    a: "Live classes run at the Westlands workshop in Nairobi or online, and recorded courses are self-paced. Access opens after payment, and you can message the instructor inside each lesson.",
  },
] as const;

export const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Training", href: "/training" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
