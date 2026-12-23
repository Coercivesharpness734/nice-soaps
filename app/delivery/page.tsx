import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { ArrowRight, Check, Clock, MapPin, Truck, Whatsapp } from "@/components/icons";
import { whatsappOrderUrl } from "@/lib/brand";
import { policiesUpdated } from "@/lib/policies";
import { delivery } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Delivery & Returns | Nice Soaps",
  description:
    "How Nice Soaps arranges delivery across Kenya by location and order size, the areas we currently deliver to, and how returns work for handmade soap bars.",
  alternates: { canonical: "/delivery" },
};

const steps = [
  {
    icon: MapPin,
    title: "Tell us where you are",
    copy: "Delivery arrangements depend on your location and the size of your order.",
  },
  {
    icon: Truck,
    title: "We confirm delivery",
    copy: "Availability, delivery arrangements and payment are confirmed with you on WhatsApp or in chat.",
  },
  {
    icon: Clock,
    title: "Stay updated",
    copy: "Order confirmations and updates are sent to you by SMS or email.",
  },
];

const returns = [
  "Unused, unopened bars can be returned within 14 days for a refund, minus delivery.",
  "For hygiene reasons we cannot accept opened soap unless it is faulty.",
  "If a bar arrives damaged, send us a photo within 48 hours and we will replace it.",
  "Refunds go back to the original payment method.",
];

export default function DeliveryPage() {
  return (
    <>
      <PageHero
        eyebrow="Delivery & returns"
        title={
          <>
            Where we <span className="italic">deliver</span>.
          </>
        }
        description="We aim to serve customers across Kenya, with delivery arranged according to your location and order size. Order confirmations and updates follow by SMS or email."
      >
        <a
          href={whatsappOrderUrl("Hi Nice Soaps, I'd like to check delivery to my area.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-gold w-full sm:w-auto"
        >
          <Whatsapp className="h-4 w-4" />
          Check delivery on WhatsApp
        </a>
        <Link href="/faq" className="btn btn-outline w-full sm:w-auto">
          Read the FAQ
        </Link>
      </PageHero>

      <section className="border-b border-line py-16 sm:py-24" aria-labelledby="how-delivery-title">
        <div className="shell">
          <div className="max-w-[38rem]">
            <p className="eyebrow">How delivery works</p>
            <h2
              id="how-delivery-title"
              className="mt-3 text-balance text-[30px] leading-[1.02] sm:text-[40px]"
            >
              Arranged around you.
            </h2>
            <p className="mt-4 max-w-[52ch] text-[14.5px] leading-relaxed text-body/70">
              {delivery.intro}
            </p>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, copy }, i) => (
              <li key={title} className="card-surface flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-gold/25 text-gold">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] tracking-[0.2em] text-gold/80">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-[21px] leading-snug text-ivory">{title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-body/65">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line py-16 sm:py-24" aria-labelledby="areas-title">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[38rem]">
              <p className="eyebrow">Delivery areas</p>
              <h2
                id="areas-title"
                className="mt-3 text-balance text-[30px] leading-[1.02] sm:text-[40px]"
              >
                Areas we deliver to.
              </h2>
              <p className="mt-4 max-w-[54ch] text-[14.5px] leading-relaxed text-body/70">
                Areas we currently deliver to (and their surroundings). Ask us if your area is not
                listed and we&rsquo;ll confirm whether we can reach you.
              </p>
            </div>
            <p className="text-[12px] text-body/60">{delivery.areas.length} areas listed</p>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {delivery.areas.map((area) => (
              <li
                key={area}
                className="border border-line px-3 py-1.5 text-[12.5px] leading-none text-body/80"
              >
                {area}
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-[60ch] text-[12.5px] leading-relaxed text-body/60">
            Popular areas include {delivery.featured.join(", ")} — and we deliver across Kenya
            depending on your location and order size. For bulk or custom orders, see{" "}
            <Link href="/bulk-orders" className="link-gold">
              Bulk &amp; custom orders
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-b border-line py-16 sm:py-24" aria-labelledby="returns-title">
        <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">Returns</p>
            <h2
              id="returns-title"
              className="mt-3 text-balance text-[30px] leading-[1.02] sm:text-[40px]"
            >
              If something isn&rsquo;t right.
            </h2>
            <p className="mt-4 max-w-[44ch] text-[14.5px] leading-relaxed text-body/70">
              Handmade soap varies slightly in colour, weight and scent between batches. If
              something arrives damaged or isn&rsquo;t what you expected, message us and we&rsquo;ll
              help.
            </p>
          </div>

          <div className="card-surface p-6 sm:p-8">
            <ul className="space-y-3.5">
              {returns.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[14px] leading-relaxed text-body/75"
                >
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-[12px] text-body/60">
              <span>Last updated: {policiesUpdated}</span>
              <Link href="/policies/terms" className="link-gold">
                Read the terms of sale
              </Link>
              <Link href="/contact" className="link-gold inline-flex items-center gap-1">
                Contact us <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
