/**
 * ONYX & GOLD — brand constants.
 *
 * Everything marked [PLACEHOLDER] is sample content to replace before launch.
 * Swap it here once and it updates across the whole site.
 */
export const brand = {
  name: "Onyx & Gold",
  legalName: "Onyx & Gold",
  tagline: "Pure. Handmade. Golden.",
  description:
    "Handmade soap and soap-making classes in Nairobi, Kenya. Natural oils, shea butter and botanicals, made in small batches.",
  city: "Nairobi",
  country: "Kenya",
  email: "[EMAIL ADDRESS]", // [PLACEHOLDER]
  phone: "[PHONE NUMBER]", // [PLACEHOLDER]
  address: "[WORKSHOP ADDRESS], Nairobi", // [PLACEHOLDER]
  hours: "Mon–Sat, 9:00–18:00 EAT",
  whatsapp: "https://wa.me/254700000000", // [PLACEHOLDER] replace with the real WhatsApp number
  social: {
    instagram: "#", // [PLACEHOLDER]
    tiktok: "#", // [PLACEHOLDER]
  },
  currency: "KES",
} as const;

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}
