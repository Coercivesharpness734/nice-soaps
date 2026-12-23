import { products, type Collection, type Product } from "@/lib/products";

export type NeedPage = {
  slug: string;
  match: string;
  label: string;
  metaTitle: string;
  title: string;
  description: string;
  intro: string[];
  tips: string[];
  productsTitle: string;
  productsNote: string;
  adviceTitle: string;
  whatsapp: string;
};

export const needPages: NeedPage[] = [
  {
    slug: "sensitive-skin",
    match: "Sensitive",
    label: "Sensitive skin",
    metaTitle: "Sensitive Skin Soap",
    title: "Start gentle. Stay gentle.",
    description:
      "Milk, oat and calendula bars for skin that reacts easily — mild everyday cleansing without a tight finish.",
    intro: [
      "If your skin feels easily irritated or tight after washing, start with a shorter ingredient list and milder bars. Our milk, oat and calendula soaps are the gentlest in the range.",
      "Keep the water lukewarm, skip heavy scrubs, and give a new bar a small patch test on your inner arm before using it all over.",
    ],
    tips: [
      "Goat Milk & Calendula is the mildest place to start",
      "Honey, Turmeric & Oat and Shea & Lavender are soft everyday options",
      "Patch test a new bar on your inner arm first",
    ],
    productsTitle: "Gentle bars to start with.",
    productsNote:
      "Milk, oat and calendula lead the way here. Patch test any new bar on your inner arm first.",
    adviceTitle: "A gentle routine",
    whatsapp: "Hi Nice Soaps, I'm looking for a gentle bar for sensitive skin.",
  },
  {
    slug: "oily-skin",
    match: "Oily",
    label: "Oily skin",
    metaTitle: "Oily Skin Soap",
    title: "Deep clean, no tightness.",
    description:
      "Charcoal and neem bars that wash away the day without leaving your skin feeling stripped.",
    intro: [
      "When your skin gets shiny through the day, a deep-clean bar once or twice a day is usually plenty. Charcoal, neem and clay help lift excess oil and leave a quiet, matte finish.",
      "Use warm rather than hot water, and follow with a light moisturiser if your skin feels dry afterwards.",
    ],
    tips: [
      "Charcoal & Black Seed is our deepest clean",
      "Neem & Tea Tree is the herbal option for an everyday reset",
      "Start with once a day and build up if your skin is happy",
    ],
    productsTitle: "Deep-clean bars to try.",
    productsNote:
      "Charcoal, neem and clay help lift excess oil. Start with one wash a day and see how your skin settles.",
    adviceTitle: "Using a deep-clean bar",
    whatsapp: "Hi Nice Soaps, I'm looking for a deep-clean bar for oily skin.",
  },
  {
    slug: "moisturising",
    match: "Moisturising",
    label: "Moisturising",
    metaTitle: "Moisturising Soap",
    title: "Soft after the shower.",
    description:
      "Shea, honey and almond oil bars for skin that feels dry or tight after washing.",
    intro: [
      "Dry-feeling skin usually needs less stripping and more cushion. Bars rich in shea butter, honey and plant oils leave a soft finish instead of a squeaky one.",
      "Wash with warm water and apply a moisturiser while your skin is still a little damp.",
    ],
    tips: [
      "Shea & Lavender is the calm, floral classic",
      "Honey, Turmeric & Oat is gently brightening",
      "Rose Clay & Vetiver adds a mineral, earthy finish",
    ],
    productsTitle: "Bars for soft, comfortable skin.",
    productsNote:
      "Shea, honey and plant oils leave a cushioned finish. Follow with moisturiser while skin is still damp.",
    adviceTitle: "Keeping skin comfortable",
    whatsapp: "Hi Nice Soaps, I'm looking for a moisturising bar for dry-feeling skin.",
  },
  {
    slug: "fresh-and-clean",
    match: "Fresh & clean",
    label: "Fresh & clean",
    metaTitle: "Fresh & Clean Soap",
    title: "Herbal, bright, awake.",
    description:
      "Tea tree, neem and vetiver bars for an everyday clean that feels fresh rather than heavy.",
    intro: [
      "For a simple, refreshing wash, look for herbal and resinous notes. These bars clean well without a sweet or watery finish.",
      "Great for a morning shower or after the gym — use them as often as your skin is comfortable.",
    ],
    tips: [
      "Neem & Tea Tree is herbal and clean",
      "Rose Clay & Vetiver is earthy and mineral",
      "Charcoal & Black Seed works well after exercise",
    ],
    productsTitle: "Fresh bars for every day.",
    productsNote:
      "Herbal, resinous and mineral notes for a clean that feels awake. Use as often as your skin is comfortable.",
    adviceTitle: "Getting a fresh finish",
    whatsapp: "Hi Nice Soaps, I'd like a fresh everyday bar.",
  },
];

export type CollectionPage = {
  slug: Collection;
  eyebrow: string;
  title: string;
  description: string;
  productsTitle: string;
  productsNote: string;
  storyTitle: string;
  story: string[];
  notesTitle: string;
  notes: string[];
  whatsapp: string;
  other: {
    slug: Collection;
    title: string;
    blurb: string;
  };
};

export const collectionPages: CollectionPage[] = [
  {
    slug: "deep-clean",
    eyebrow: "Collection 01",
    title: "The Deep Clean Collection",
    description:
      "Charcoal, neem and black seed — deep-clean bars with a quiet finish and no tightness afterwards.",
    productsTitle: "Choose your deep clean.",
    productsNote:
      "Both bars are cut at 120 g. Add one to your bag, or order the pair on WhatsApp.",
    storyTitle: "Deep clean, quiet finish.",
    story: [
      "The Deep Clean Collection is for the days you want a thorough wash: after work, after the gym, or whenever your skin feels like it needs a proper reset.",
      "Both bars are made in small batches with natural ingredients and cut by hand. They lather richly, rinse clean and leave your skin feeling comfortable rather than stripped.",
    ],
    notesTitle: "What makes these different",
    notes: [
      "Charcoal & Black Seed — smoky, resinous and our deepest clean",
      "Neem & Tea Tree — herbal, fresh and made for everyday use",
      "Good for skin that gets shiny through the day",
      "Cut and wrapped by hand in small batches",
    ],
    whatsapp: "Hi Nice Soaps, I'd like to order from The Deep Clean Collection.",
    other: {
      slug: "glow",
      title: "The Glow Collection",
      blurb: "Softer, warmer bars boxed as gift sets with a hand-written note.",
    },
  },
  {
    slug: "glow",
    eyebrow: "Collection 02",
    title: "The Glow Collection",
    description:
      "Honey, turmeric, rose clay and shea — softer bars boxed as gift sets with a hand-written note.",
    productsTitle: "Choose a bar or a gift set.",
    productsNote:
      "Both Glow bars are cut at 120 g. Ask for a gift set and we'll box them with a hand-written note.",
    storyTitle: "Warmer, softer, gift-ready.",
    story: [
      "The Glow Collection is warmer and a little sweeter: honey and turmeric, rose clay and vetiver, with shea butter for a soft finish.",
      "It is the collection we box as gift sets. Tell us the occasion and what you would like the note to say, and we will wrap it and write it by hand.",
    ],
    notesTitle: "Gifting notes",
    notes: [
      "Honey, Turmeric & Oat — warm, sweet and gently brightening",
      "Rose Clay & Vetiver — earthy, mineral and grounded",
      "Boxed as gift sets with a hand-written note",
      "A simple gift for birthdays, thank-yous and housewarmings",
    ],
    whatsapp: "Hi Nice Soaps, I'd like to order from The Glow Collection.",
    other: {
      slug: "deep-clean",
      title: "The Deep Clean Collection",
      blurb: "Charcoal and neem bars for a deeper, quieter clean.",
    },
  },
];

export function getNeedPage(slug: string): NeedPage | undefined {
  return needPages.find((need) => need.slug === slug);
}

export function getCollectionPage(slug: string): CollectionPage | undefined {
  return collectionPages.find((collection) => collection.slug === slug);
}

export function productsForNeed(match: string): Product[] {
  return products.filter((product) => product.needs.includes(match));
}

export function productsForCollection(slug: string): Product[] {
  return products.filter((product) => product.collection === slug);
}
