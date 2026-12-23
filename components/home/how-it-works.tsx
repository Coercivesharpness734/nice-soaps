import { Bag, Truck, Whatsapp } from "@/components/icons";

const steps = [
  {
    icon: Bag,
    number: "01",
    title: "Choose your soap",
    copy: "Pick by skin need, scent or collection. Add a gift note if it's for someone else.",
  },
  {
    icon: Whatsapp,
    number: "02",
    title: "Order on WhatsApp",
    copy: "Tap Order on WhatsApp from your bag, or send your list in chat. We confirm availability and delivery with you.",
  },
  {
    icon: Truck,
    number: "03",
    title: "Get it delivered",
    copy: "We arrange delivery across Kenya by your location and order size. Order confirmations and updates come by SMS or email.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-b border-line py-16 sm:py-24" aria-labelledby="how-title">
      <div className="shell">
        <div className="max-w-[36rem]">
          <p className="eyebrow">How it works</p>
          <h2 id="how-title" className="mt-3 text-[32px] leading-[1.02] sm:text-[44px]">
            Three steps, no fuss.
          </h2>
        </div>

        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          {steps.map(({ icon: Icon, number, title, copy }, i) => (
            <li
              key={number}
              className={`relative md:border-t md:border-line md:pt-6 ${
                i === steps.length - 1 ? "" : "border-b border-line pb-8 md:border-b-0 md:pb-0"
              }`}
            >
              <div className="flex items-center justify-between md:block">
                <span className="text-[11px] tracking-[0.2em] text-gold/80">{number}</span>
                <span className="flex h-11 w-11 items-center justify-center border border-gold/25 text-gold md:mt-5">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <h3 className="mt-4 font-serif text-[21px] leading-snug text-ivory">{title}</h3>
              <p className="mt-2 max-w-[36ch] text-[13.5px] leading-relaxed text-body/60">
                {copy}
              </p>
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -bottom-[5px] left-1/2 hidden h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-r border-t border-gold/30 bg-ink md:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
