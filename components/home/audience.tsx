import { audiences } from "@/lib/profile";

export function Audience() {
  return (
    <section
      id="who-we-serve"
      className="border-b border-line py-16 sm:py-24"
      aria-labelledby="audience-title"
    >
      <div className="shell">
        <div className="max-w-[38rem]">
          <p className="eyebrow">Who we serve</p>
          <h2
            id="audience-title"
            className="mt-3 max-w-[16ch] text-balance text-[32px] leading-[1.02] sm:text-[44px]"
          >
            From one bar to a whole shelf.
          </h2>
          <p className="mt-4 max-w-[50ch] text-[15px] leading-relaxed text-body/70">
            We manufacture for individual customers, businesses and aspiring makers — from a
            single bar for home to bulk orders for shops, spas and hotels.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((audience, i) => (
            <li key={audience.title} className="card-surface flex gap-4 p-5 sm:p-6">
              <span className="pt-1 text-[10px] tracking-[0.18em] text-gold/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-serif text-[19px] leading-snug text-ivory sm:text-[20px]">
                  {audience.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-body/60">
                  {audience.note}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
