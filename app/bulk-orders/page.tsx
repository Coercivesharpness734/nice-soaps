import type { Metadata } from "next";
import Link from "next/link";
import { BulkQuoteForm } from "@/components/bulk-quote-form";
import { PageHero } from "@/components/page-hero";
import { ArrowRight, Check, Whatsapp } from "@/components/icons";
import { brand, whatsappOrderUrl } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Bulk & Custom Orders | Nice Soaps",
  description:
    "Request a quote for bulk or custom soap orders — shops, wholesalers, hotels, salons, spas, weddings and corporate gifts. Competitive prices and special discounts depend on quantity.",
  alternates: { canonical: "/bulk-orders" },
};

const steps = [
  {
    number: "01",
    title: "Share your brief",
    copy: "Tell us the product, quantity, delivery area and the date you need it.",
  },
  {
    number: "02",
    title: "Get a quote",
    copy: "We welcome bulk orders and can offer competitive prices and special discounts depending on the quantity ordered.",
  },
  {
    number: "03",
    title: "Confirm & track",
    copy: "Availability, delivery and payment details are confirmed with you. Order confirmations and updates follow by SMS or email.",
  },
];

const notes = [
  "Competitive prices and special discounts depend on quantity ordered.",
  "Minimum quantities may depend on the product and order requirements.",
  "Customised beauty, bathing and gift soaps are available.",
];

export default function BulkOrdersPage() {
  return (
    <>
      <PageHero
        eyebrow="Bulk & custom orders"
        title={
          <>
            Soap for the whole <span className="italic">guest list</span>.
          </>
        }
        description="We supply shops, wholesalers, hotels, salons, spas, weddings and corporate gifts. Tell us what you need and we'll put together a quote — minimum quantities may depend on the product and order requirements."
      >
        <a
          href={whatsappOrderUrl("Hi Nice Soaps, I'd like to talk about a bulk or custom order.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-gold w-full sm:w-auto"
        >
          <Whatsapp className="h-4 w-4" />
          Chat on WhatsApp
        </a>
        <Link href="/range" className="btn btn-outline w-full sm:w-auto">
          See the full range
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="border-b border-line py-16 sm:py-24" aria-labelledby="bulk-steps-title">
        <div className="shell">
          <div className="max-w-[38rem]">
            <p className="eyebrow">How bulk pricing works</p>
            <h2
              id="bulk-steps-title"
              className="mt-3 text-balance text-[30px] leading-[1.02] sm:text-[40px]"
            >
              Three steps to a quote.
            </h2>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.number} className="card-surface flex flex-col p-6 sm:p-7">
                <span className="text-[11px] tracking-[0.2em] text-gold/80">{step.number}</span>
                <h3 className="mt-3 font-serif text-[22px] leading-snug text-ivory">{step.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-body/65">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line py-16 sm:py-24" aria-labelledby="quote-title">
        <div className="shell grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">Request a quote</p>
            <h2
              id="quote-title"
              className="mt-3 max-w-[16ch] text-balance text-[32px] leading-[1.02] sm:text-[42px]"
            >
              Tell us what you need.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[14.5px] leading-relaxed text-body/70">
              Fill in the form and send it on WhatsApp or in the site chat. We&rsquo;ll reply during
              business hours to confirm quantities, pricing and delivery.
            </p>

            <ul className="mt-6 space-y-3 border-t border-line pt-6">
              {notes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-body/70"
                >
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" />
                  {note}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-[12.5px] leading-relaxed text-body/60">
              Prefer to send a quick message first? WhatsApp{" "}
              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="link-gold"
              >
                {brand.whatsappNumber}
              </a>
              .
            </p>
          </div>

          <BulkQuoteForm />
        </div>
      </section>
    </>
  );
}
