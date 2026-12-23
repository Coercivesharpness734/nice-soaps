import type { Metadata } from "next";
import Link from "next/link";
import { Range } from "@/components/home/range";
import { PageHero } from "@/components/page-hero";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Our Full Range | Nice Soaps",
  description:
    "Nice Soaps manufactures bar soaps — turmeric, aloe vera, neem, carrot, papaya, charcoal, herbal and customised soaps — plus liquid soaps, shower gels, shampoos, lotions and body oils in Nairobi, Kenya.",
  alternates: { canonical: "/range" },
};

export default function RangePage() {
  return (
    <>
      <PageHero
        eyebrow="The workshop"
        title={
          <>
            More from the <span className="italic">workshop</span>.
          </>
        }
        description="Alongside the six featured bars, we manufacture a wider range of soaps and personal-care products for individuals, shops, spas and hotels — with natural ingredients and a variety of formulations."
      >
        <Link href="/shop" className="btn btn-gold w-full sm:w-auto">
          Shop the six bars
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/bulk-orders" className="btn btn-outline w-full sm:w-auto">
          Bulk &amp; custom orders
        </Link>
      </PageHero>
      <Range />
    </>
  );
}
