import Link from "next/link";
import { SoapArt } from "@/components/soap-art";
import { ArrowRight, Sparkle } from "@/components/icons";
import { collections } from "@/lib/products";

export function Collections() {
  return (
    <section
      id="collections"
      className="border-b border-line py-16 sm:py-24"
      aria-labelledby="collections-title"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Collections</p>
            <h2
              id="collections-title"
              className="mt-3 max-w-[16ch] text-balance text-[32px] leading-[1.02] sm:text-[44px]"
            >
              Two houses. One standard.
            </h2>
          </div>
          <p className="max-w-[34ch] text-[13.5px] leading-relaxed text-body/60">
            Choose the Deep Clean collection for a deeper wash, or the Glow collection for
            something softer, warmer, and easier to give away.
          </p>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {collections.map((collection) => (
            <article
              key={collection.key}
              className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden border border-line sm:min-h-[520px]"
            >
              <div className="absolute inset-x-0 top-0 h-[68%] overflow-hidden">
                <SoapArt
                  variant={collection.art}
                  label={`${collection.title} — soap still life`}
                  className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, #0b0b0b 0%, rgba(11,11,11,0.92) 34%, rgba(11,11,11,0.55) 52%, rgba(11,11,11,0.12) 74%, rgba(11,11,11,0) 100%)",
                }}
              />
              <div className="relative p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold/80">
                  Collection {collection.number}
                </p>
                <h3 className="mt-2 font-serif text-[28px] leading-none text-ivory sm:text-[34px]">
                  {collection.title}
                </h3>
                <p className="mt-3 max-w-[36ch] text-[13.5px] leading-relaxed text-body/70">
                  {collection.copy}
                </p>
                <div className="mt-6">
                  <Link
                    href={collection.href}
                    className={
                      collection.gold
                        ? "btn btn-gold w-full sm:w-auto"
                        : "btn btn-outline w-full sm:w-auto"
                    }
                  >
                    {collection.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                {collection.gold && (
                  <p className="mt-4 flex items-center gap-2 text-[11.5px] text-body/60">
                    <Sparkle className="h-3 w-3 text-gold/80" />
                    Add a gift message — we&rsquo;ll write it by hand.
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
