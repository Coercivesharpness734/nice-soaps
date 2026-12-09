import { ArrowRight, Gem, Sparkle, Star } from "@/components/icons";

const perks = [
  { icon: Star, label: "Earn points on every order" },
  { icon: Sparkle, label: "Refer a friend, both get rewarded" },
  { icon: Gem, label: "First access to new batches" },
];

export function GoldClub() {
  return (
    <section id="club" className="border-b border-line py-14 sm:py-20" aria-labelledby="club-title">
      <div className="shell">
        <div className="relative overflow-hidden border-y border-gold/25 bg-[radial-gradient(ellipse_at_20%_0%,rgba(201,162,39,0.08),transparent_60%)] px-5 py-9 sm:px-8 sm:py-11">
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="eyebrow">The Gold Club</p>
              <h2
                id="club-title"
                className="mt-3 max-w-[16ch] text-balance text-[32px] leading-[1.02] sm:text-[42px]"
              >
                A little gold back.
              </h2>
              <p className="mt-3 max-w-[46ch] text-[14.5px] leading-relaxed text-body/65">
                Points on what you buy, a referral code for a friend, and the first look at new
                batches before they sell out.
              </p>
            </div>

            <div>
              <ul className="space-y-2.5">
                {perks.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2.5 text-[13px] text-body/75">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-gold" />
                    {label}
                  </li>
                ))}
              </ul>
              <a href="#newsletter" className="btn btn-gold mt-6 w-full sm:w-auto">
                Join Gold Club
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
