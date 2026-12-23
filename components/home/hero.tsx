import Link from "next/link";
import { HeroArt } from "@/components/hero-art";
import { ArrowRight } from "@/components/icons";

export function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden border-b border-line"
      aria-label="Nice Soaps handmade soap"
    >
      <HeroArt className="absolute inset-0 h-full w-full" />
      <div aria-hidden className="hero-overlay absolute inset-0" />

      <div className="shell relative flex min-h-[600px] items-end pb-12 pt-24 sm:min-h-[660px] sm:pb-16 md:min-h-[720px] md:items-center md:pb-20 lg:min-h-[760px]">
        <div className="max-w-[640px] animate-fade-up">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-7 bg-gold/70" aria-hidden />
            Nairobi, Kenya · Handmade soap
          </p>

          <h1 className="mt-5 max-w-[15ch] text-balance text-[42px] leading-[0.98] text-ivory sm:text-[56px] lg:text-[68px]">
            Handmade soap with a <span className="italic">golden</span> touch.
          </h1>

          <p className="mt-5 max-w-[46ch] text-pretty text-[16px] leading-relaxed text-body/85 sm:text-[17px]">
            Natural ingredients and a variety of formulations, made in small batches with a golden
            touch.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/shop" className="btn btn-gold w-full sm:w-auto">
              Shop soaps
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/training" className="btn btn-outline w-full sm:w-auto">
              Learn soap-making
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
