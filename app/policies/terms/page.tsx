import type { Metadata } from "next";
import Link from "next/link";
import { PolicyDocument, PolicySection } from "@/components/policy-document";
import { brand } from "@/lib/brand";
import { policiesUpdated } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Terms of Sale | Nice Soaps",
  description:
    "The terms that apply when you order handmade soap or personal-care products, request a bulk quote, or book a class with Nice Soaps in Kenya.",
  alternates: { canonical: "/policies/terms" },
};

export default function TermsOfSalePage() {
  return (
    <PolicyDocument
      title="Terms of sale"
      description="How orders, prices, delivery, returns and training bookings work when you shop with Nice Soaps."
      lastUpdated={policiesUpdated}
    >
      <PolicySection title="About these terms">
        <p>
          These terms apply to soap and personal-care orders, bulk and custom requests, and
          training bookings with Nice Soaps. They are written for shoppers in Kenya and are
          governed by the laws of Kenya.
        </p>
        <p>
          By placing an order or booking a class you agree to these terms. If something is not
          clear, ask us before you order on WhatsApp at {brand.whatsappNumber} or through our{" "}
          <Link href="/contact" className="link-gold">
            contact page
          </Link>
          .
        </p>
      </PolicySection>

      <PolicySection title="Orders and acceptance">
        <p>
          Adding items to your bag on this site does not place an order or take payment. Orders
          are placed when you send your list on WhatsApp or in the site chat. A contract is
          formed once we confirm availability, delivery arrangements and payment with you.
        </p>
        <p>
          We may decline or limit an order — for example if a bar is out of stock or a quantity
          is not available. Handmade batches are small, so availability can change quickly.
        </p>
      </PolicySection>

      <PolicySection title="Prices and payment">
        <p>
          Individual bar prices are shown in Kenyan shillings on this site. Prices for bulk,
          custom and gift-set orders are confirmed in the quote we send you and are valid for
          the period stated in that quote.
        </p>
        <p>
          No payment is taken on this website. Payment details are confirmed directly with you
          when you order or enrol. Please do not send payment until we have confirmed your order
          and the payment details with you.
        </p>
      </PolicySection>

      <PolicySection title="Handmade bars">
        <p>
          Our soaps are made by hand in small batches with natural ingredients. Because of that,
          colour, weight, scent and appearance can vary slightly from bar to bar and from batch
          to batch. Those variations are part of handmade soap and are not faults.
        </p>
        <p>
          Product descriptions and skin-need guidance on this site are general information, not
          medical advice. Natural ingredients can still cause a reaction in some people. If you
          have sensitive skin or a known allergy, check the ingredients list on the product page
          and patch test a new bar on your inner arm first. Stop using a bar if it irritates
          your skin and speak to a pharmacist or doctor if needed.
        </p>
      </PolicySection>

      <PolicySection title="Delivery and returns">
        <p>
          Delivery is arranged across Kenya according to your location and order size. The
          areas we currently deliver to, how delivery is arranged, and how returns and damaged
          items are handled are set out on our{" "}
          <Link href="/delivery" className="link-gold">
            Delivery &amp; returns
          </Link>{" "}
          page.
        </p>
      </PolicySection>

      <PolicySection title="Training and classes">
        <p>
          Class and course places are subject to availability. When you send an enrolment
          request, we will confirm the next available date, the fee and payment details with
          you. Your place is confirmed once we have agreed those details and received payment.
        </p>
        <p>
          Course materials, video lessons and class notes are for your personal use and should
          not be shared or resold. If you need to change your class date, tell us as early as
          possible and we will do our best to move you to another available date.
        </p>
      </PolicySection>

      <PolicySection title="Bulk and custom orders">
        <p>
          We welcome bulk and custom orders for shops, wholesalers, hotels, salons, spas,
          weddings and corporate gifts. Competitive prices and special discounts depend on the
          quantity ordered, and minimum quantities may depend on the product and order
          requirements. Custom labels, gift notes and packaging are confirmed in your quote. See{" "}
          <Link href="/bulk-orders" className="link-gold">
            Bulk &amp; custom orders
          </Link>{" "}
          for how to request a quote.
        </p>
      </PolicySection>

      <PolicySection title="Site content and intellectual property">
        <p>
          The Nice Soaps name, logo, product illustrations, photographs, written content and
          this website are owned by Nice Soaps or used with permission. You are welcome to share
          links to our pages, but please do not copy or reuse our content or images for
          commercial purposes without our permission.
        </p>
      </PolicySection>

      <PolicySection title="Liability">
        <p>
          We take care to describe our products accurately and to pack and arrange delivery
          properly. To the extent permitted by law, we are not responsible for indirect or
          consequential losses, or for losses arising from misuse of a product or failure to
          follow the guidance and ingredient information provided.
        </p>
        <p>
          Nothing in these terms excludes or limits any liability that cannot be excluded or
          limited under Kenyan law, including your rights as a consumer.
        </p>
      </PolicySection>

      <PolicySection title="Changes to these terms">
        <p>
          We may update these terms to reflect changes in our products, ordering process or the
          law. The version published on this page at the time you order applies to that order.
          Please check the &ldquo;last updated&rdquo; date above.
        </p>
      </PolicySection>
    </PolicyDocument>
  );
}
