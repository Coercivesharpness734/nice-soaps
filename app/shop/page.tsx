import type { Metadata } from "next";
import Link from "next/link";
import { BestSellers } from "@/components/home/best-sellers";
import { Collections } from "@/components/home/collections";
import { HowItWorks } from "@/components/home/how-it-works";
import { Needs } from "@/components/home/needs";
import { Range } from "@/components/home/range";
import { PageHero } from "@/components/page-hero";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Shop Handmade Soap | Nice Soaps",
  description:
    "Shop handmade soap from Nice Soaps in Nairobi — featured bars and collections, plus turmeric, aloe, neem, carrot, papaya and charcoal soaps and personal care. Order on WhatsApp.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        eyebrow="Shop"
        title={
          <>
            Six bars. <span className="italic">No</span> fuss.
          </>
        }
        description="Handmade in small batches with natural ingredients, cut and wrapped by hand. Pick by skin need, scent or collection — or order directly on WhatsApp."
      >
        <Link href="#shop" className="btn btn-gold w-full sm:w-auto">
          Browse the bars
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>
      <BestSellers eyebrow="All soaps" title="Find your bar." />
      <Needs />
      <Collections />
      <Range />
      <HowItWorks />
    </>
  );
}
