import { ArrowRight, Check, Whatsapp } from "@/components/icons";
import { brand } from "@/lib/brand";
import { manufacturing } from "@/lib/profile";

export function Range() {
  return (
    <section id="range" className="border-b border-line py-16 sm:py-24" aria-labelledby="range-title">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">What we manufacture</p>
            <h2
              id="range-title"
              className="mt-3 max-w-[16ch] text-balance text-[32px] leading-[1.02] sm:text-[44px]"
            >
              More from the workshop.
            </h2>
          </div>
          <p className="max-w-[38ch] text-[13.5px] leading-relaxed text-body/60">
            Alongside the six featured bars above, we make a wider range of soaps and
            personal-care products for individuals and businesses.
          </p>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {manufacturing.map((group, i) => (
            <article key={group.title} className="card-surface flex flex-col p-6 sm:p-8">
              <span className="text-[10px] tracking-[0.2em] text-gold/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-serif text-[24px] leading-none text-ivory sm:text-[27px]">
                {group.title}
              </h3>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-body/70">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] leading-relaxed text-body/60">
          Looking for a specific bar, a customised soap or personal care for your business?
          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="link-gold inline-flex min-h-11 items-center gap-1.5"
          >
            <Whatsapp className="h-3.5 w-3.5" />
            Ask us on WhatsApp
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </p>
      </div>
    </section>
  );
}
