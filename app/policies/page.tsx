import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/lib/brand";
import { delivery } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Policies | Nice Soaps",
  description:
    "Privacy, terms, delivery and returns, and cookie policy for Nice Soaps, handmade soap in Nairobi, Kenya.",
  alternates: { canonical: "/policies" },
};

const lastUpdated = "23 December 2026";

const sections = [
  { id: "privacy", label: "Privacy" },
  { id: "terms", label: "Terms" },
  { id: "delivery", label: "Delivery & returns" },
  { id: "cookies", label: "Cookies" },
];

export default function PoliciesPage() {
  return (
    <div className="shell max-w-[52rem] py-14 sm:py-20">
      <p className="eyebrow">Nice Soaps</p>
      <h1 className="mt-3 text-[38px] leading-[1.02] sm:text-[52px]">Policies, in plain English.</h1>
      <p className="mt-4 max-w-[60ch] text-[14.5px] leading-relaxed text-body/60">
        Last updated: {lastUpdated}. These pages explain how we handle your information, orders and
        deliveries in line with Kenya&rsquo;s Data Protection Act, 2019.
      </p>

      <nav aria-label="Policies" className="mt-8 flex flex-wrap gap-2">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="rounded-full border border-line px-4 py-2 text-[12px] text-body/70 transition-colors hover:border-gold/45 hover:text-ivory"
          >
            {section.label}
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-14">
        <section id="privacy" aria-labelledby="privacy-title" className="scroll-mt-28">
          <h2 id="privacy-title" className="text-[27px] sm:text-[32px]">
            Privacy policy
          </h2>
          <div className="mt-4 space-y-4 text-[14.5px] leading-[1.75] text-body/70">
            <p>
              We collect the details we need to process your order and answer your messages: your
              name, phone number, email address, delivery address and order details.
            </p>
            <p>
              We use your details to confirm and deliver your order, send order confirmations and
              updates by SMS or email, answer your questions, and (only with your consent) send
              occasional product and class updates. You can withdraw consent at any time.
            </p>
            <p>
              We keep order records for as long as tax and accounting rules require. You can ask us
              for a copy of your data, ask us to correct it, or ask us to delete what we no longer
              need to keep. Under the Data Protection Act, 2019 you may also complain to the Office
              of the Data Protection Commissioner.
            </p>
            <p>
              We share data only with providers who help us run the shop — hosting, communications
              and delivery — and only what they need. We do not sell your data.
            </p>
            <p>
              Questions or requests: message us on WhatsApp at{" "}
              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="link-gold"
              >
                {brand.whatsappNumber}
              </a>
              . We aim to respond within 7 days.
            </p>
          </div>
        </section>

        <section id="terms" aria-labelledby="terms-title" className="scroll-mt-28">
          <h2 id="terms-title" className="text-[27px] sm:text-[32px]">
            Terms of sale
          </h2>
          <div className="mt-4 space-y-4 text-[14.5px] leading-[1.75] text-body/70">
            <p>
              Prices are shown in Kenyan shillings (KES). Delivery arrangements and any applicable
              charges are confirmed with you before payment. We may change prices, but never after
              you have paid for an order.
            </p>
            <p>
              An order is confirmed once we have confirmed availability and payment with you on
              WhatsApp or in chat — not when you send your bag. If an item sells out before
              confirmation, we will let you know and suggest an alternative or refund that item in
              full.
            </p>
            <p>
              Handmade soap varies slightly in colour, weight and scent between batches. That is
              part of the product, not a fault. If something arrives damaged, message us a photo
              within 48 hours and we will replace it.
            </p>
            <p>
              Training places are confirmed on payment. Live classes include a lye-safety briefing;
              you must follow it and wear the protective equipment provided. Recorded courses are
              for personal use and may not be shared or resold. Certificates are issued on
              completion and carry a verification code.
            </p>
          </div>
        </section>

        <section id="delivery" aria-labelledby="delivery-title" className="scroll-mt-28">
          <h2 id="delivery-title" className="text-[27px] sm:text-[32px]">
            Delivery &amp; returns
          </h2>
          <div className="mt-4 space-y-4 text-[14.5px] leading-[1.75] text-body/70">
            <p>
              {delivery.intro} Areas we currently deliver to (and their surroundings):{" "}
              {delivery.areas.join(", ")}.
            </p>
            <p>
              We send order confirmations and updates through SMS or email so you stay informed
              about your purchases and delivery arrangements.
            </p>
            <p>
              Unused, unopened bars can be returned within 14 days for a refund, minus delivery.
              For hygiene reasons we cannot accept opened soap unless it is faulty. Refunds go back
              to the original payment method.
            </p>
          </div>
        </section>

        <section id="cookies" aria-labelledby="cookies-title" className="scroll-mt-28">
          <h2 id="cookies-title" className="text-[27px] sm:text-[32px]">
            Cookies &amp; browser storage
          </h2>
          <div className="mt-4 space-y-4 text-[14.5px] leading-[1.75] text-body/70">
            <p>
              This site stores your bag in your browser&rsquo;s local storage so it is still there
              when you return. That storage is essential for the cart to work.
            </p>
            <p>
              We do not use advertising cookies or sell cookie data. If we add analytics or other
              non-essential cookies later, we will ask for your consent first. Clearing your
              browser storage will empty your bag.
            </p>
          </div>
        </section>
      </div>

      <div className="mt-14 border-t border-line pt-6">
        <Link href="/shop" className="link-gold text-[13px]">
          ← Back to the shop
        </Link>
      </div>
    </div>
  );
}
