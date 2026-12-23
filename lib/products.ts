import { brand } from "@/lib/brand";
import { delivery } from "@/lib/profile";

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
    slug: "sensitive-skin",
    label: "Sensitive skin",
    note: "Milk, oat, calendula",
    art: "milk" as ArtVariant,
    href: "/shop/needs/sensitive-skin",
  },
  {
    slug: "oily-skin",
    label: "Oily skin",
    note: "Charcoal, neem, clay",
    art: "charcoal" as ArtVariant,
    href: "/shop/needs/oily-skin",
  },
  {
    slug: "moisturising",
    label: "Moisturising",
    note: "Shea, honey, almond",
    art: "honey" as ArtVariant,
    href: "/shop/needs/moisturising",
  },
  {
    slug: "fresh-and-clean",
    label: "Fresh & clean",
    note: "Tea tree, vetiver",
    art: "neem" as ArtVariant,
    href: "/shop/needs/fresh-and-clean",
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
    href: "/shop/collections/deep-clean",
    gold: false,
  },
  {
    key: "glow",
    number: "02",
    title: "The Glow Collection",
    copy: "Honey, turmeric, oat and shea — boxed as gift sets, with a hand-written note.",
    art: "bundle" as ArtVariant,
    cta: "Shop gift sets",
    href: "/shop/collections/glow",
    gold: true,
  },
] as const;

export type Course = {
  id: string;
  slug: string;
  title: string;
  level: string;
  price: number; // [PLACEHOLDER]
  summary: string;
  suitable: string;
  duration: string;
  where: string;
  schedule: string;
  format: "live" | "recorded";
  includes: string[];
  learn: string[];
};

// [PLACEHOLDER] Class times, formats and schedules are sample content.
export const courses: Course[] = [
  {
    id: "c_live",
    slug: "cold-process-soap-making-live",
    title: "Cold-Process Soap Making — Live",
    level: "Beginner",
    price: 6500, // [PLACEHOLDER]
    summary:
      "The full cold-process method in one practical day, from lye safety to a wrapped bar.",
    suitable:
      "Home makers who want to make reliable bars for family and friends, or a confident start towards selling.",
    duration: "1 day · 10:00–16:00 EAT",
    where: "Westlands, Nairobi or online",
    schedule: "Saturdays · runs monthly",
    format: "live",
    includes: ["Lye-safety walkthrough", "All oils and moulds", "Four bars to take home"],
    learn: [
      "Read a soap recipe and calculate lye safely",
      "Make a cold-process batch from start to cut",
      "Spot and fix common soap-making problems",
      "Cure, wrap and store your bars properly",
    ],
  },
  {
    id: "c_recorded",
    slug: "soap-makers-course",
    title: "The Soap Maker's Course",
    level: "Beginner to intermediate",
    price: 4800, // [PLACEHOLDER]
    summary:
      "Make your first bars at your own pace, with the full method broken into short lessons.",
    suitable:
      "Self-paced learners who want to learn soap-making properly at home, on their own schedule.",
    duration: "12 lessons · self-paced",
    where: "Online · start anytime",
    schedule: "Access opens once payment is confirmed",
    format: "recorded",
    includes: ["Signed video links", "Ask-the-instructor threads", "Certificate on completion"],
    learn: [
      "The full cold-process method, lesson by lesson",
      "Colour, scent and additives made simple",
      "How to plan batches and price your bars",
      "A simple routine for curing and storing",
    ],
  },
  {
    id: "c_milk",
    slug: "milk-honey-and-colour",
    title: "Milk, Honey & Colour",
    level: "Intermediate",
    price: 5200, // [PLACEHOLDER]
    summary:
      "A half-day for makers ready to move beyond a plain bar into milk, honey and natural colour.",
    suitable:
      "Makers who have made a plain bar before and want to add milk, honey and natural colour with confidence.",
    duration: "Half day · 14:00–17:00 EAT",
    where: "Westlands, Nairobi",
    schedule: "Selected Saturday afternoons",
    format: "live",
    includes: ["Milk soap method", "Natural colourants", "Starter kit included"],
    learn: [
      "Work with milk and honey in cold-process soap",
      "Use natural colourants for consistent results",
      "Adjust a base recipe for a richer bar",
      "Finish bars for gifting or sale",
    ],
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

const deliveryAreasText = delivery.areas.join(", ");

export const faqs = [
  {
    q: "How do I place an order?",
    a: `Order directly through WhatsApp on ${brand.whatsappNumber} — it's the easiest way to ask about products and get faster order processing. You can also add items to your bag on this site and tap Order on WhatsApp or Send order in chat.`,
  },
  {
    q: "Do you offer discounts for bulk purchases?",
    a: "Yes. We welcome bulk orders and are open to offering competitive prices and special discounts depending on the quantity ordered. Tell us the product, quantity and delivery area and we'll send you a quote.",
  },
  {
    q: "Do you have minimum order quantities?",
    a: "We welcome both individual and bulk orders. Minimum quantities may depend on the particular product and order requirements — ask us and we'll confirm what applies to your order.",
  },
  {
    q: "Do you deliver, and which areas do you cover?",
    a: `We aim to serve customers across Kenya. Delivery arrangements can be made depending on your location and order size. Areas we currently deliver to (and their surroundings): ${deliveryAreasText}. Ask us if your area is not listed and we'll confirm.`,
  },
  {
    q: "Will I receive order confirmations and updates?",
    a: "Yes. We send order confirmations and updates through SMS or email to keep you informed about your purchases and delivery arrangements.",
  },
  {
    q: "Do you have product photographs?",
    a: "Yes — we have product photographs and promotional images, and we are working towards maintaining a professional product catalogue for marketing and online sales. You can also browse current products on our WhatsApp catalogue.",
  },
  {
    q: "How does the training work?",
    a: "We offer professional soap-making and beauty-product manufacturing training that helps aspiring entrepreneurs establish their own businesses. Our current classes are listed on the Training page, or message us and we'll help you choose.",
  },
  {
    q: "Can I return an order?",
    a: "Unused, unopened bars can be returned within 14 days. If a bar arrives damaged, send us a photo and we'll replace it. See our delivery and returns policy for the full details.",
  },
] as const;

export const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Training", href: "/training" },
  { label: "Gold Club", href: "/gold-club" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
