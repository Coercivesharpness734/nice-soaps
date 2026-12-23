import type { Metadata } from "next";
import Link from "next/link";
import { ChatSection } from "@/components/home/chat-section";
import { ChatOpenButton } from "@/components/chat-open-button";
import { PageHero } from "@/components/page-hero";
import { ArrowRight, Bag, Gem, Hand, Help, Truck, Whatsapp } from "@/components/icons";
import { brand } from "@/lib/brand";
import { delivery } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Contact | Nice Soaps",
  description:
    "Contact Nice Soaps — order on WhatsApp, chat on the site, and find the right page for delivery, bulk quotes, training, order updates and FAQs.",
  alternates: { canonical: "/contact" },
};

const cards = [
  {
    icon: Whatsapp,
    title: "WhatsApp orders",
    lines: [
      brand.whatsappNumber,
      "Order directly on WhatsApp for convenient communication, product inquiries and faster order processing.",
    ],
    href: brand.whatsapp,
    cta: "Open WhatsApp",
    external: true,
  },
  {
    icon: Bag,
    title: "Product catalogue",
    lines: ["View our products and place your order on WhatsApp."],
    href: brand.whatsappCatalog,
    cta: "Browse the catalogue",
    external: true,
  },
  {
    icon: Gem,
    title: "Bulk & custom orders",
    lines: [
      "Shops, wholesalers, hotels, salons, spas, weddings and corporate gifts.",
      "Competitive prices and special discounts depend on quantity.",
    ],
    href: "/bulk-orders",
    cta: "Request a quote",
    external: false,
  },
  {
    icon: Truck,
    title: "Delivery & returns",
    lines: [
      "Delivery is arranged across Kenya by your location and order size.",
      `${delivery.featured.join(", ")} and more.`,
    ],
    href: "/delivery",
    cta: "See delivery areas",
    external: false,
  },
  {
    icon: Hand,
    title: "Training & classes",
    lines: [
      "Hands-on soap-making classes in Westlands, Nairobi or online, plus recorded and beauty-product training.",
    ],
    href: "/training",
    cta: "View classes",
    external: false,
  },
  {
    icon: Help,
    title: "FAQ & order updates",
    lines: [
      "Order confirmations and updates are sent by SMS or email.",
      `Replies during business hours: ${brand.hours}.`,
    ],
    href: "/faq",
    cta: "Read the FAQ",
    external: false,
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Talk to <span className="italic">us</span>.
          </>
        }
        description="Questions about a bar, an order, a class or a bulk request? Order directly on WhatsApp, or message us in the chat on this site."
      >
        <a
          href={brand.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-gold w-full sm:w-auto"
        >
          Order on WhatsApp
          <Whatsapp className="h-4 w-4" />
        </a>
        <ChatOpenButton label="Chat on the site" className="btn btn-outline w-full sm:w-auto" />
      </PageHero>

      <section
        className="border-b border-line py-12 sm:py-16"
        aria-label="Ways to contact and get help"
      >
        <div className="shell grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ icon: Icon, title, lines, href, cta, external }) => {
            const inner = (
              <>
                <span className="flex h-11 w-11 items-center justify-center border border-gold/25 text-gold transition-colors group-hover:border-gold/60">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-serif text-[20px] leading-none text-ivory">{title}</h2>
                <div className="mt-2.5 space-y-1 text-[13.5px] leading-relaxed text-body/65">
                  {lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <span className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-[10px] uppercase tracking-[0.16em] text-gold">
                  {cta}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </>
            );

            const className = "card-surface group flex flex-col p-5 sm:p-6";

            if (external) {
              return (
                <a
                  key={title}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${className} transition-colors hover:border-gold/45`}
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link
                key={title}
                href={href}
                className={`${className} transition-colors hover:border-gold/45`}
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      <ChatSection />
    </>
  );
}
