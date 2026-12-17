import type { Metadata } from "next";
import { Explore } from "@/components/home/explore";
import { GoldClub } from "@/components/home/gold-club";
import { Hero } from "@/components/home/hero";
import { Newsletter } from "@/components/home/newsletter";
import { TrustStrip } from "@/components/home/trust-strip";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Nice Soaps | Handmade Soap in Kenya",
  description:
    "Handmade soap with a natural touch. Natural oils and botanicals, made in small batches in Nairobi. Shop soaps, gift sets and soap-making classes. M-Pesa and card accepted.",
};

const site = "https://nicesoaps.co.ke"; // [PLACEHOLDER] production domain
const hero = products[0];

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Nice Soaps",
  description:
    "Handmade soap and soap-making classes in Nairobi, Kenya. Natural oils, shea butter and botanicals, made in small batches.",
  url: site,
  image: `${site}/images/og.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "[WORKSHOP ADDRESS]", // [PLACEHOLDER]
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: "Kenya",
  currenciesAccepted: "KES",
  paymentAccepted: "M-Pesa, Credit Card, Debit Card",
  priceRange: "KES 1,200–1,400",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: `${hero.name} Handmade Soap`,
  image: `${site}/images/og.jpg`,
  description:
    "A handmade cold-process soap bar with activated charcoal, black seed oil, shea butter and olive oil. Made in small batches in Nairobi, Kenya.",
  sku: "NS-01",
  brand: { "@type": "Brand", name: "Nice Soaps" },
  offers: {
    "@type": "Offer",
    url: `${site}/shop`,
    priceCurrency: "KES",
    price: hero.price.toString(),
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <Hero />
      <TrustStrip />
      <Explore />
      <GoldClub />
      <Newsletter />
    </>
  );
}
