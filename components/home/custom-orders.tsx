"use client";

import { ArrowRight, Gem, Whatsapp } from "@/components/icons";
import { brand } from "@/lib/brand";

const uses = [
  { label: "Shops and wholesalers", note: "Retail stock and bulk quantities" },
  { label: "Hotels, salons and spas", note: "Guest rooms, treatment rooms and repeat orders" },
  { label: "Weddings and corporate gifts", note: "Favours, welcome baskets and custom labels" },
];

export function CustomOrders() {
  const requestQuote = () =>
    window.dispatchEvent(
      new CustomEvent("nice-soaps:chat-open", {
        detail: {
          message:
            "I'd like a quote for a bulk order. Here's what I have in mind — product, quantity, delivery area and date:",
          reply:
            "Thanks — I've got your brief. We welcome bulk orders and can offer competitive prices and special discounts depending on quantity. Share the product, quantity, delivery area and date, and we'll send your quote.",
        },
      }),
    );

  return (
    <section
      id="custom"
      className="border-b border-line py-16 sm:py-24"
      aria-labelledby="custom-title"
    >
      <div className="shell">
        <div className="card-surface relative grid gap-10 overflow-hidden p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.09),transparent_65%)]"
          />
          <div className="relative">
            <p className="eyebrow">Custom &amp; bulk orders</p>
            <h2
              id="custom-title"
              className="mt-3 max-w-[16ch] text-balance text-[32px] leading-[1.02] sm:text-[44px]"
            >
              Soap for the whole guest list.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[14.5px] leading-relaxed text-body/65">
              We welcome bulk orders for shops, wholesalers, hotels, salons, spas, weddings and
              corporate gifts. Competitive prices and special discounts depend on the quantity
              ordered — tell us what you need and we&rsquo;ll quote.
            </p>
            <button onClick={requestQuote} className="btn btn-gold mt-7 w-full sm:w-auto">
              Request a quote
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-body/60">
              <Gem className="mt-0.5 h-3 w-3 shrink-0 text-gold/80" />
              Minimum quantities may depend on the product and order requirements.
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-body/60">
              Prefer WhatsApp?{" "}
              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="link-gold inline-flex items-center gap-1"
              >
                <Whatsapp className="h-3 w-3" />
                Send your bulk request there
              </a>
              .
            </p>
          </div>

          <ul className="relative divide-y divide-line border-t border-line lg:border-t-0">
            {uses.map((use, i) => (
              <li key={use.label} className="flex items-center gap-4 py-4 lg:py-5">
                <span className="w-6 text-[10px] tracking-[0.18em] text-gold/80">
                  0{i + 1}
                </span>
                <div>
                  <p className="font-serif text-[19px] leading-tight text-ivory">{use.label}</p>
                  <p className="mt-1 text-[12px] text-body/60">{use.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
