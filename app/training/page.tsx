import type { Metadata } from "next";
import Link from "next/link";
import { Academy } from "@/components/home/academy";
import { Faq } from "@/components/home/faq";
import { PageHero } from "@/components/page-hero";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Soap-Making Classes in Nairobi | Nice Soaps",
  description:
    "Learn cold-process soap making with Nice Soaps: hands-on live classes in Nairobi or online, and a self-paced recorded course. No experience needed — every class starts with lye safety.",
  alternates: { canonical: "/training" },
};

export default function TrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="Training"
        title={
          <>
            Learn a craft you can <span className="italic">hold</span>.
          </>
        }
        description="Cold-process soap making, taught properly — live at our Nairobi workshop or online, or at your own pace with the recorded course. Small groups, real ingredients, and a bar you take home."
      >
        <Link href="#training" className="btn btn-gold w-full sm:w-auto">
          View courses
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>
      <Academy />
      <Faq />
    </>
  );
}
