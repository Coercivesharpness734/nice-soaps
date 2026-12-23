/**
 * NICE SOAPS — brand constants.
 *
 * WhatsApp ordering details come from the Nice Soaps business profile and FAQ
 * document. Anything still marked [PLACEHOLDER] is sample content to replace
 * when the real details are available.
 */
export const brand = {
  name: "Nice Soaps",
  legalName: "Nice Soaps",
  tagline: "The Natural Touch",
  description:
    "Handmade soap and soap-making training in Nairobi, Kenya. Natural ingredients, small batches, and delivery arranged across Kenya.",
  city: "Nairobi",
  country: "Kenya",
  hours: "Mon–Sat, 9:00–18:00 EAT",
  whatsapp: "https://wa.me/254703535552",
  whatsappNumber: "+254 703 535552",
  whatsappCatalog: "https://wa.me/c/254703535552",
  currency: "KES",
} as const;

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function whatsappOrderUrl(message: string): string {
  return `${brand.whatsapp}?text=${encodeURIComponent(message)}`;
}
