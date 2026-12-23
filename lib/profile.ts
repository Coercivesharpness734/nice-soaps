/**
 * Business profile content for Nice Soaps.
 *
 * Source: Nice Soaps Business Profile and Frequently Asked Questions.
 * Edit once here and the About, Shop and policy pages stay in step.
 */

export const values = [
  "Quality",
  "Affordability",
  "Innovation",
  "Customer satisfaction",
] as const;

export const about = {
  intro:
    "At Nice Soaps, we focus on quality, affordability, innovation and customer satisfaction. We incorporate natural ingredients into our products and offer a variety of formulations to meet different customer needs.",
  training:
    "Beyond manufacturing, we also empower aspiring entrepreneurs through professional soap-making and beauty-product manufacturing training, helping them establish their own businesses.",
  vision:
    "To become a leading and trusted manufacturer of quality personal-care and cleaning products in Kenya and beyond.",
  mission:
    "To manufacture affordable, innovative and quality products while empowering entrepreneurs through skills development, training and business opportunities.",
} as const;

export const manufacturing = [
  {
    title: "Bar soaps",
    items: [
      "Turmeric, Aloe Vera, Neem, Carrot, Papaya and Charcoal soaps",
      "Herbal and organic soaps",
      "Customised beauty and bathing soaps",
    ],
  },
  {
    title: "Other personal care",
    items: [
      "Liquid soaps",
      "Shower gels",
      "Shampoos",
      "Lotions",
      "Body oils",
      "Other personal-care products",
    ],
  },
] as const;

export const audiences = [
  {
    title: "Individual consumers",
    note: "Everyday soap and personal-care products for home.",
  },
  {
    title: "Retail shops and supermarkets",
    note: "Products for shelves and resale.",
  },
  {
    title: "Wholesalers and distributors",
    note: "Bulk quantities for onward supply.",
  },
  {
    title: "Beauty salons and spas",
    note: "Soap and care products for clients and treatment rooms.",
  },
  {
    title: "Hotels and other hospitality businesses",
    note: "Guest amenities and repeat orders.",
  },
  {
    title: "Entrepreneurs and aspiring soap manufacturers",
    note: "Training to help you establish and grow your own business.",
  },
] as const;

export const delivery = {
  intro:
    "We aim to serve customers across Kenya. Delivery arrangements can be made depending on your location and order size.",
  featured: ["Wangige", "Limuru", "Kikuyu", "Kiambu", "Ruaka"],
  areas: [
    "Wangige",
    "Limuru",
    "Ngecha",
    "Kabuku",
    "Ndenderu",
    "Gitaru",
    "Nyambare",
    "Ngarariga",
    "Murengeti",
    "Uplands",
    "Kimende",
    "Kikuyu",
    "Zambezi",
    "Dagoretti",
    "Gikambura",
    "Karinde",
    "Maimahiu",
    "Suswa",
    "Kiambu",
    "Ndumberi",
    "Kirigiti",
    "Laini",
    "Banana",
    "Kawaida",
    "Ruaka",
    "Muchatha",
    "Ngegu",
    "Senior",
    "Ting'ang'a",
    "Githiga",
    "Ikinu",
    "Githunguri",
    "Kambaa",
  ],
} as const;
