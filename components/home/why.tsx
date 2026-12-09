import { Hand, Leaf, Shield } from "@/components/icons";

const benefits = [
  {
    icon: Leaf,
    title: "Skin-friendly oils",
    copy: "Shea, olive and coconut oils, chosen for what they leave behind — not what they strip away.",
  },
  {
    icon: Hand,
    title: "Cold-process craft",
    copy: "Made slowly, below 40°C, so the oils keep their character. Cut and stamped by hand.",
  },
  {
    icon: Shield,
    title: "No harsh chemicals",
    copy: "No synthetic fragrance, no parabens, no palm oil. Scent comes from essential oils and botanicals.",
  },
];

export function Why() {
  return (
    <section id="about" className="border-b border-line py-16 sm:py-24" aria-labelledby="about-title">
      <div className="shell grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div>
          <p className="eyebrow">Why Onyx &amp; Gold</p>
          <h2 id="about-title" className="mt-3 max-w-[14ch] text-balance text-[32px] leading-[1.02] sm:text-[44px]">
            Soap, the slow way.
          </h2>
          <p className="mt-5 max-w-[38ch] text-[15px] leading-relaxed text-body/75">
            We started in a Nairobi kitchen with one mould and a stubborn idea: soap should be
            simple enough to read on the label, and good enough to keep on the shelf.
          </p>
          <p className="mt-4 max-w-[38ch] text-[15px] leading-relaxed text-body/60">
            Every recipe starts with oils we would use on our own skin. Nothing is added to make a
            bar cheaper.
          </p>
          <p className="mt-8 flex items-center gap-3 border-t border-gold/25 pt-5 text-[11px] uppercase tracking-[0.18em] text-body/60">
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden />
            Made in Nairobi · Cut by hand
          </p>
        </div>

        <ul className="divide-y divide-line">
          {benefits.map(({ icon: Icon, title, copy }) => (
            <li key={title} className="flex gap-4 py-6 first:pt-0 last:pb-0 sm:gap-6">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center border border-gold/25 text-gold sm:h-12 sm:w-12">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-serif text-[19px] leading-snug text-ivory sm:text-[21px]">
                  {title}
                </h3>
                <p className="mt-1.5 max-w-[52ch] text-[13.5px] leading-relaxed text-body/60">
                  {copy}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
