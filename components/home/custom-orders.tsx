"use client";

import { ArrowRight, Gem } from "@/components/icons";

const uses = [
  { label: "Weddings", note: "Favours and welcome baskets" },
  { label: "Hotels & lodges", note: "Guest rooms, repeat orders" },
  { label: "Corporate gifts", note: "Custom labels and boxes" },
];

export function CustomOrders() {
  const requestQuote = () =>
    window.dispatchEvent(
      new CustomEvent("nice-soaps:chat-open", {
        detail: {
          message:
            "I'd like a quote for a bulk order. Here's what I have in mind — quantity, date and any custom labels:",
          reply:
            "Thanks — I've got your brief. Share the quantity, date and any label or colour ideas, and we'll come back with a quote and lead time here.",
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
              Weddings, hotels and corporate gifts — the same soap, made to your colours, scent and
              label. We&rsquo;ll quote by quantity and date, then keep the whole order in one chat.
            </p>
            <button onClick={requestQuote} className="btn btn-gold mt-7 w-full sm:w-auto">
              Request a quote
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-3 flex items-center gap-2 text-[11px] text-body/60">
              <Gem className="h-3 w-3 text-gold/80" />
              Minimum quantities apply. We&rsquo;ll confirm lead time with your quote.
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
