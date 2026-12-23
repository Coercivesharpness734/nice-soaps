import Link from "next/link";
import { ArrowRight, Check, Whatsapp } from "@/components/icons";
import { whatsappOrderUrl } from "@/lib/brand";
import { manufacturing } from "@/lib/profile";

export function Range() {
  return (
    <section className="border-b border-line py-16 sm:py-24" aria-label="What we manufacture">
      <div className="shell">
        <div className="grid gap-4 md:grid-cols-2">
          {manufacturing.map((group, i) => (
            <article key={group.title} className="card-surface flex flex-col p-6 sm:p-8">
              <span className="text-[10px] tracking-[0.2em] text-gold/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-3 font-serif text-[24px] leading-none text-ivory sm:text-[27px]">
                {group.title}
              </h2>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-body/70"
                  >
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="card-surface mt-6 flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-serif text-[21px] leading-snug text-ivory">
              Looking for a specific bar, a customised soap or personal care for your business?
            </p>
            <p className="mt-1.5 max-w-[54ch] text-[13px] leading-relaxed text-body/60">
              Tell us the product and quantity you have in mind. Minimum quantities may depend on
              the product and order requirements.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
            <Link href="/bulk-orders" className="btn btn-gold w-full sm:w-auto">
              Bulk &amp; custom orders
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappOrderUrl("Hi Nice Soaps, I'd like to ask about your full range.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline w-full sm:w-auto"
            >
              <Whatsapp className="h-4 w-4" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
