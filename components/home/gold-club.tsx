import Link from "next/link";
import { ArrowRight, Gem } from "@/components/icons";

export function GoldClub() {
  return (
    <section id="club" className="border-b border-line py-14 sm:py-20" aria-labelledby="club-title">
      <div className="shell">
        <div className="relative overflow-hidden border-y border-gold/25 bg-[radial-gradient(ellipse_at_20%_0%,rgba(201,162,39,0.08),transparent_60%)] px-5 py-9 sm:px-8 sm:py-11">
          <div className="grid items-center gap-7 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="eyebrow flex items-center gap-2">
                <Gem className="h-4 w-4" />
                The Gold Club
              </p>
              <h2
                id="club-title"
                className="mt-3 max-w-[16ch] text-balance text-[32px] leading-[1.02] sm:text-[42px]"
              >
                A little gold back.
              </h2>
              <p className="mt-3 max-w-[46ch] text-[14.5px] leading-relaxed text-body/65">
                Points on what you buy, a referral reward for you and a friend, and the first look
                at new batches before they sell out.
              </p>
            </div>

            <div className="lg:justify-self-end">
              <Link href="/gold-club" className="btn btn-gold w-full sm:w-auto">
                Explore The Gold Club
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-3 text-[11.5px] leading-relaxed text-body/60 sm:text-right">
                Free to join · Points, referrals and early access
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
