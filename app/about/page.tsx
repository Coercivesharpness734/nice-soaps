import type { Metadata } from "next";
import Link from "next/link";
import { Audience } from "@/components/home/audience";
import { Reviews } from "@/components/home/reviews";
import { Why } from "@/components/home/why";
import { PageHero } from "@/components/page-hero";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "About | Nice Soaps",
  description:
    "Nice Soaps focuses on quality, affordability, innovation and customer satisfaction — natural ingredients, a variety of formulations, and training for aspiring entrepreneurs.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Quality care, <span className="italic">naturally</span>.
          </>
        }
        description="Natural soap and personal-care products for everyday needs, made in Kenya — and professional training for aspiring entrepreneurs."
      >
        <Link href="/shop" className="btn btn-gold w-full sm:w-auto">
          Shop the soaps
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>
      <Why />
      <Audience />
      <Reviews />
    </>
  );
}
