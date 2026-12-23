import { Gem, Hand, Star } from "@/components/icons";
import { about } from "@/lib/profile";

const pillars = [
  {
    icon: Star,
    title: "Our vision",
    copy: about.vision,
  },
  {
    icon: Gem,
    title: "Our mission",
    copy: about.mission,
  },
  {
    icon: Hand,
    title: "Training that empowers",
    copy: about.training,
  },
];

export function Why() {
  return (
    <section id="about" className="border-b border-line py-16 sm:py-24" aria-labelledby="about-title">
      <div className="shell grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div>
          <p className="eyebrow">Why Nice Soaps</p>
          <h2 id="about-title" className="mt-3 max-w-[14ch] text-balance text-[32px] leading-[1.02] sm:text-[44px]">
            Quality, made accessible.
          </h2>
          <p className="mt-5 max-w-[40ch] text-[15px] leading-relaxed text-body/75">
            {about.intro}
          </p>
          <p className="mt-8 flex items-start gap-3 border-t border-gold/25 pt-5 text-[11px] uppercase leading-relaxed tracking-[0.18em] text-body/60">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden />
            Natural ingredients · Quality personal care · Entrepreneur training
          </p>
        </div>

        <ul className="divide-y divide-line">
          {pillars.map(({ icon: Icon, title, copy }) => (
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
