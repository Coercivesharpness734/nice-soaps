import Link from "next/link";
import { SoapArt } from "@/components/soap-art";
import { ArrowRight } from "@/components/icons";
import { needs } from "@/lib/products";

export function Needs() {
  return (
    <section className="border-b border-line py-16 sm:py-24" aria-labelledby="needs-title">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Shop by need</p>
            <h2 id="needs-title" className="mt-3 text-[32px] leading-[1.02] sm:text-[44px]">
              Start with your skin.
            </h2>
          </div>
          <p className="max-w-[32ch] text-[13.5px] leading-relaxed text-body/60">
            Tell us what your skin does and we&rsquo;ll point you to one honest bar — not a
            twelve-step routine.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4">
          {needs.map((need) => (
            <Link
              key={need.label}
              href={need.href}
              className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden border border-line transition-colors duration-300 hover:border-gold/45"
            >
              <SoapArt
                variant={need.art}
                label={`${need.label} — soap still life`}
                className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"
              />
              <div className="relative flex items-end justify-between gap-2 p-4 sm:p-5">
                <div>
                  <h3 className="font-serif text-[18px] leading-tight text-ivory sm:text-[21px]">
                    {need.label}
                  </h3>
                  <p className="mt-1 text-[10.5px] leading-snug text-body/60 sm:text-[11.5px]">
                    {need.note}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
