import Link from "next/link";
import { ArrowRight, Bag, Chat, Hand, Help, Leaf, Truck } from "@/components/icons";

const pages = [
  {
    href: "/shop",
    icon: Bag,
    title: "Shop",
    copy: "Six featured bars and two collections, each with its own page — pick by skin need, add to your bag or order on WhatsApp.",
    cta: "Shop the soaps",
  },
  {
    href: "/training",
    icon: Hand,
    title: "Training",
    copy: "Hands-on classes in Westlands, Nairobi or online, a self-paced recorded course, and training for aspiring entrepreneurs.",
    cta: "See the classes",
  },
  {
    href: "/about",
    icon: Leaf,
    title: "About",
    copy: "Our values, vision, mission and the customers we make for — plus what customers say.",
    cta: "Read our story",
  },
  {
    href: "/faq",
    icon: Help,
    title: "FAQ",
    copy: "How ordering works, delivery areas, bulk discounts, order updates, product photos and returns.",
    cta: "Read the answers",
  },
  {
    href: "/delivery",
    icon: Truck,
    title: "Delivery & returns",
    copy: "The areas we deliver to, how delivery is arranged by location and order size, and how returns work.",
    cta: "Check delivery areas",
  },
  {
    href: "/contact",
    icon: Chat,
    title: "Contact",
    copy: "Order on WhatsApp, chat on the site, or find the page you need for quotes, delivery or classes.",
    cta: "Get in touch",
  },
];

export function Explore() {
  return (
    <section id="explore" className="border-b border-line py-16 sm:py-24" aria-labelledby="explore-title">
      <div className="shell">
        <div className="max-w-[38rem]">
          <p className="eyebrow">Explore Nice Soaps</p>
          <h2
            id="explore-title"
            className="mt-3 text-balance text-[32px] leading-[1.02] sm:text-[44px]"
          >
            Find what you came for.
          </h2>
          <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-body/70">
            Shop the bars, book a class, check delivery, read how they&rsquo;re made or get in
            touch — every section has its own page.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map(({ href, icon: Icon, title, copy, cta }) => (
            <Link
              key={href}
              href={href}
              className="card-surface group flex flex-col p-6 transition-colors duration-300 hover:border-gold/45 sm:p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center border border-gold/25 text-gold transition-colors duration-300 group-hover:border-gold/60">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-[24px] leading-none text-ivory sm:text-[27px]">
                {title}
              </h3>
              <p className="mt-3 flex-1 max-w-[44ch] text-[13.5px] leading-relaxed text-body/65">
                {copy}
              </p>
              <span className="mt-6 inline-flex min-h-11 items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-gold">
                {cta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
