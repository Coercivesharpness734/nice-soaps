import type { Metadata } from "next";
import Link from "next/link";
import { Reviews } from "@/components/home/reviews";
import { TrustStrip } from "@/components/home/trust-strip";
import { Why } from "@/components/home/why";
import { PageHero } from "@/components/page-hero";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "About | Nice Soaps",
  description:
    "Nice Soaps makes cold-process soap in small batches in Nairobi, Kenya — natural oils, shea butter and botanicals, cut and wrapped by hand.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Made slowly, in <span className="italic">Nairobi</span>.
          </>
        }
        description="Natural oils, shea butter and botanicals — chosen for what they leave on your skin, not what they strip away. Every bar is made in small batches, cut and wrapped by hand."
      >
        <Link href="/shop" className="btn btn-gold w-full sm:w-auto">
          Shop the soaps
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/contact" className="btn btn-outline w-full sm:w-auto">
          Talk to us
        </Link>
      </PageHero>
      <Why />
      <TrustStrip />
      <Reviews />
    </>
  );
}
