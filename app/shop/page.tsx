import type { Metadata } from "next";
import Link from "next/link";
import { BestSellers } from "@/components/home/best-sellers";
import { Collections } from "@/components/home/collections";
import { TrustStrip } from "@/components/home/trust-strip";
import { ChatOpenButton } from "@/components/chat-open-button";
import { PageHero } from "@/components/page-hero";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Shop Handmade Soap | Nice Soaps",
  description:
    "Shop handmade cold-process soap from Nice Soaps in Nairobi — charcoal, honey, shea, neem and goat milk bars, plus gift-ready collections. M-Pesa and card accepted.",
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
        description="Cold-processed in small batches in Nairobi, cut and wrapped by hand. Pick by skin need, scent or collection — or start with the charcoal bar people keep coming back for."
      >
        <Link href="#collections" className="btn btn-outline w-full sm:w-auto">
          Explore collections
          <ArrowRight className="h-4 w-4" />
        </Link>
        <ChatOpenButton label="Not sure? Ask in chat" />
      </PageHero>
      <TrustStrip />
      <BestSellers eyebrow="All soaps" title="Find your bar." showViewAll={false} />
      <Collections />
    </>
  );
}
