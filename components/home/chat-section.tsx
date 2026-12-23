import { Check, Gem, Whatsapp } from "@/components/icons";
import { brand } from "@/lib/brand";

const bullets = [
  "Product advice before you buy",
  "Order and delivery updates in one thread",
  "Custom, bulk and gift requests",
];

export function ChatSection() {
  return (
    <section id="chat" className="border-b border-line py-16 sm:py-24" aria-labelledby="chat-title">
      <div className="shell grid items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <div>
          <p className="eyebrow">Chat with us</p>
          <h2
            id="chat-title"
            className="mt-3 max-w-[15ch] text-balance text-[32px] leading-[1.02] sm:text-[46px]"
          >
            Questions? Ask us right here.
          </h2>
          <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-body/70">
            Message us on the site about a bar, an order, a gift or a class — or order directly
            through WhatsApp. The conversation stays with your order.
          </p>

          <ul className="mt-6 space-y-2.5">
            {bullets.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[13.5px] text-body/75">
                <Check className="h-3.5 w-3.5 shrink-0 text-gold" />
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-7 max-w-[46ch] text-[11px] leading-relaxed text-body/60">
            Replies during business hours: {brand.hours}. Prefer WhatsApp?{" "}
            <a
              href={brand.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="link-gold inline-flex items-center gap-1"
            >
              <Whatsapp className="h-3 w-3" />
              Order on WhatsApp
            </a>
            . Order confirmations and updates follow by SMS or email.
          </p>
        </div>

        <div className="relative">
          <span className="absolute -top-3 right-4 z-10 bg-ink px-2 text-[9px] uppercase tracking-[0.18em] text-body/60">
            Example conversation
          </span>
          <div className="card-surface overflow-hidden">
            <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-gold">
                  <Gem className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[12.5px] leading-tight text-ivory">Nice Soaps</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-body/60">
                    <span className="h-1 w-1 rounded-full bg-gold" aria-hidden />
                    Usually replies in a few hours
                  </p>
                </div>
              </div>
              <span className="text-[9px] uppercase tracking-[0.14em] text-body/60">Chat</span>
            </div>

            <div className="space-y-3 bg-[#0f0f0f] px-4 py-5">
              <div className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-gold px-3.5 py-2.5 text-[12.5px] leading-relaxed text-ink">
                  Is the charcoal bar right for oily skin?
                </p>
              </div>
              <div className="flex justify-start">
                <p className="max-w-[85%] rounded-2xl rounded-bl-sm border border-line bg-[#1b1b1b] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-body">
                  Yes — it&rsquo;s our deepest clean. Start with that three or four times a week and
                  see how your skin settles.
                </p>
              </div>
              <div className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-gold px-3.5 py-2.5 text-[12.5px] leading-relaxed text-ink">
                  Perfect. Can I add a gift note?
                </p>
              </div>
              <div className="flex justify-start">
                <p className="max-w-[85%] rounded-2xl rounded-bl-sm border border-line bg-[#1b1b1b] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-body">
                  Of course. Tell us what to write and we&rsquo;ll do it by hand.
                </p>
              </div>
              <p className="mx-auto mt-4 w-fit border border-gold/25 px-3 py-1.5 text-[9.5px] uppercase tracking-[0.14em] text-gold/80">
                Order #1042 · Out for delivery
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
