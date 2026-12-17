import type { Metadata } from "next";
import { ChatSection } from "@/components/home/chat-section";
import { ChatOpenButton } from "@/components/chat-open-button";
import { CustomOrders } from "@/components/home/custom-orders";
import { Faq } from "@/components/home/faq";
import { PageHero } from "@/components/page-hero";
import { ArrowRight, Chat, Clock, MapPin, Whatsapp } from "@/components/icons";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact | Nice Soaps",
  description:
    "Contact Nice Soaps in Nairobi, Kenya — chat with us on the site, message us on WhatsApp, or ask about orders, soap-making classes and bulk orders.",
  alternates: { canonical: "/contact" },
};

const details = [
  {
    icon: MapPin,
    title: "Visit",
    lines: [brand.address, "Workshop visits by appointment."],
  },
  {
    icon: Clock,
    title: "Hours",
    lines: [brand.hours, "We reply during business hours."],
  },
  {
    icon: Chat,
    title: "Talk",
    lines: [brand.phone, brand.email],
  },
];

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
        description="Questions about a bar, an order, a class or a bulk request? Message us in the chat on this site, or reach the workshop directly."
      >
        <ChatOpenButton label="Start a chat" />
      </PageHero>

      <section className="border-b border-line py-12 sm:py-16" aria-label="Workshop details">
        <div className="shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {details.map(({ icon: Icon, title, lines }) => (
            <article key={title} className="card-surface flex flex-col p-5 sm:p-6">
              <span className="flex h-11 w-11 items-center justify-center border border-gold/25 text-gold">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-serif text-[20px] leading-none text-ivory">{title}</h2>
              <div className="mt-2.5 space-y-1 text-[13.5px] leading-relaxed text-body/65">
                {lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </article>
          ))}
          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="card-surface group flex flex-col p-5 transition-colors hover:border-gold/45 sm:p-6"
          >
            <span className="flex h-11 w-11 items-center justify-center border border-gold/25 text-gold transition-colors group-hover:border-gold/60">
              <Whatsapp className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-serif text-[20px] leading-none text-ivory">WhatsApp</h2>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-body/65">
              Message the workshop directly on WhatsApp.
            </p>
            <span className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-gold">
              Open WhatsApp
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>
      </section>

      <ChatSection />
      <CustomOrders />
      <Faq />
    </>
  );
}
