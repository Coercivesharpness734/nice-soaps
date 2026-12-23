import type { Metadata } from "next";
import Link from "next/link";
import { ChatOpenButton } from "@/components/chat-open-button";
import { PageHero } from "@/components/page-hero";
import { ArrowRight, Whatsapp } from "@/components/icons";
import { brand } from "@/lib/brand";
import { policiesUpdated, policyCards } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Policies | Nice Soaps",
  description:
    "Privacy, terms, delivery and returns, and cookie policy for Nice Soaps, handmade soap in Nairobi, Kenya.",
  alternates: { canonical: "/policies" },
};

export default function PoliciesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nice Soaps"
        title={
          <>
            Policies, in <span className="italic">plain</span> English.
          </>
        }
        description={`Last updated: ${policiesUpdated}. These pages explain how we handle your information, orders and deliveries in line with Kenya's Data Protection Act, 2019.`}
      >
        <Link href="/contact" className="btn btn-gold w-full sm:w-auto">
          Contact us
          <ArrowRight className="h-4 w-4" />
        </Link>
        <ChatOpenButton label="Ask in chat" className="btn btn-outline w-full sm:w-auto" />
      </PageHero>

      <section className="border-b border-line py-12 sm:py-16" aria-label="Policy pages">
        <div className="shell grid gap-4 sm:grid-cols-2">
          {policyCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="card-surface group flex flex-col p-6 transition-colors hover:border-gold/45 sm:p-7"
            >
              <h2 className="font-serif text-[23px] leading-tight text-ivory">{card.title}</h2>
              <p className="mt-2.5 flex-1 max-w-[46ch] text-[13.5px] leading-relaxed text-body/65">
                {card.summary}
              </p>
              <span className="mt-5 inline-flex min-h-11 items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-gold">
                {card.cta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <p className="shell mt-8 max-w-[60ch] text-[12.5px] leading-relaxed text-body/60">
          Questions about a policy? Message us on WhatsApp at{" "}
          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="link-gold inline-flex items-center gap-1"
          >
            <Whatsapp className="h-3 w-3" />
            {brand.whatsappNumber}
          </a>{" "}
          or start a chat on the{" "}
          <Link href="/contact" className="link-gold">
            contact page
          </Link>
          .
        </p>
      </section>
    </>
  );
}
