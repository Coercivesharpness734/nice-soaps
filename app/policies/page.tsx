import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Policies | Nice Soaps",
  description:
    "Privacy, terms, delivery and returns, and cookie policy for Nice Soaps, handmade soap in Nairobi, Kenya.",
  alternates: { canonical: "/policies" },
};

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
        Last updated: [DATE]. These pages explain how we handle your information, orders and
        deliveries in line with Kenya&rsquo;s Data Protection Act, 2019.
      </p>
      <p className="mt-4 border border-gold/25 bg-[#141210] px-4 py-3 text-[12px] leading-relaxed text-body/60">
        [PLACEHOLDER] This is sample policy copy for the build. Have it reviewed by a Kenyan lawyer
        and add your registered company details before launch.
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
              We collect what we need to sell you soap and teach you how to make it: your name,
              phone number, email address, delivery address, order history and messages you send us.
              We do not collect card numbers — card payments are handled by our payment provider,
              and M-Pesa payments are confirmed by Safaricom.
            </p>
            <p>
              We use your details to take payment, deliver your order, send order updates, answer
              your messages, and (only with your consent) send occasional product and class emails.
              You can withdraw consent at any time.
            </p>
            <p>
              We keep order records for as long as tax and accounting rules require. You can ask us
              for a copy of your data, ask us to correct it, or ask us to delete what we no longer
              need to keep. Under the Data Protection Act, 2019 you may also complain to the Office
              of the Data Protection Commissioner.
            </p>
            <p>
              We share data only with providers who help us run the shop — hosting, payments, email
              and SMS delivery — and only what they need. We do not sell your data.
            </p>
            <p>
              Questions or requests: {`[EMAIL ADDRESS]`}. We aim to respond within 7 days.
            </p>
          </div>
        </section>

        <section id="terms" aria-labelledby="terms-title" className="scroll-mt-28">
          <h2 id="terms-title" className="text-[27px] sm:text-[32px]">
            Terms of sale
          </h2>
          <div className="mt-4 space-y-4 text-[14.5px] leading-[1.75] text-body/70">
            <p>
              Prices are shown in Kenyan shillings (KES) and include VAT where applicable. Delivery
              is charged separately and shown before payment. We may change prices, but never after
              you have paid for an order.
            </p>
            <p>
              An order is confirmed when payment is confirmed by M-Pesa or our card provider, not
              when you tap pay. If a bar sells out before payment, we will cancel and refund that
              line in full.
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
              Nairobi orders usually arrive in 1–2 working days. The rest of Kenya takes 2–4
              working days. Delivery fees depend on your zone and are shown at checkout. Collection
              from the Nairobi workshop is free by appointment.
            </p>
            <p>
              You will get an SMS and an email when your order is paid, packed and out for delivery.
              Rider details appear in your messages when the order leaves the workshop.
            </p>
            <p>
              Unused, unopened bars can be returned within 14 days for a refund, minus delivery.
              For hygiene reasons we cannot accept opened soap unless it is faulty. Refunds go back
              to the original payment method.
            </p>
            <p className="text-body/60">
              [PLACEHOLDER] Confirm your delivery zones, fees and return window before launch.
            </p>
          </div>
        </section>

        <section id="cookies" aria-labelledby="cookies-title" className="scroll-mt-28">
          <h2 id="cookies-title" className="text-[27px] sm:text-[32px]">
            Cookies
          </h2>
          <div className="mt-4 space-y-4 text-[14.5px] leading-[1.75] text-body/70">
            <p>
              We use essential cookies to keep your cart, sign-in and security working. With your
              consent, we may also use analytics cookies to understand which pages help people find
              the right bar. You can change your choice at any time.
            </p>
            <p>
              We do not use advertising cookies or sell cookie data. Blocking essential cookies may
              stop the cart from working.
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
