import type { Metadata } from "next";
import Link from "next/link";
import { ChatOpenButton } from "@/components/chat-open-button";
import { Faq } from "@/components/home/faq";
import { PageHero } from "@/components/page-hero";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "FAQ | Nice Soaps",
  description:
    "Answers about ordering on WhatsApp, delivery areas, bulk discounts, minimum order quantities, order confirmations, product photos, training and returns at Nice Soaps.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Good questions, <span className="italic">short</span> answers.
          </>
        }
        description="Ordering on WhatsApp, delivery areas, bulk discounts, order updates, product photos and training. If yours isn't here, ask us in chat or send us a message."
      >
        <Link href="/contact" className="btn btn-gold w-full sm:w-auto">
          Contact us
          <ArrowRight className="h-4 w-4" />
        </Link>
        <ChatOpenButton label="Ask in chat" className="btn btn-outline w-full sm:w-auto" />
      </PageHero>
      <Faq />
    </>
  );
}
