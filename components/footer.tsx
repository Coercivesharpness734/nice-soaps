import Link from "next/link";
import { BrandLockup } from "@/components/brand-lockup";
import { Whatsapp } from "@/components/icons";
import { brand } from "@/lib/brand";
import { delivery } from "@/lib/profile";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All soaps", href: "/shop" },
      { label: "The Deep Clean Collection", href: "/shop/collections/deep-clean" },
      { label: "The Glow Collection", href: "/shop/collections/glow" },
      { label: "Full range", href: "/range" },
    ],
  },
  {
    title: "Learn & join",
    links: [
      { label: "Training", href: "/training" },
      { label: "Live class", href: "/training/cold-process-soap-making-live" },
      { label: "Recorded course", href: "/training/soap-makers-course" },
      { label: "The Gold Club", href: "/gold-club" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Delivery & returns", href: "/delivery" },
      { label: "Bulk & custom orders", href: "/bulk-orders" },
    ],
  },
];

const policyLinks = [
  { label: "Policies", href: "/policies" },
  { label: "Privacy", href: "/policies/privacy" },
  { label: "Terms", href: "/policies/terms" },
  { label: "Delivery & returns", href: "/delivery" },
  { label: "Cookies", href: "/policies/cookies" },
];

const highlights = ["Order on WhatsApp", "Bulk orders welcome", "Delivery across Kenya"];

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#0e0e0e]">
      <div className="shell pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <BrandLockup />
            <p className="mt-5 max-w-[38ch] text-[13.5px] leading-relaxed text-body/60">
              Handmade soap and soap-making training in Nairobi, Kenya. Order on WhatsApp; delivery
              is arranged across Kenya.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 border border-line px-4 text-[12.5px] text-body/70 transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Whatsapp className="h-4 w-4" />
                {brand.whatsappNumber}
              </a>
              <a
                href={brand.whatsappCatalog}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center border border-line px-4 text-[12.5px] text-body/70 transition-colors hover:border-gold/50 hover:text-gold"
              >
                WhatsApp catalogue
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold/80">
                Order &amp; updates
              </p>
              <div className="mt-3 space-y-2 text-[13px] leading-relaxed text-body/60">
                <p>Order confirmations and updates by SMS or email.</p>
                <p>{brand.hours}</p>
                <p>Delivery arrangements depend on your location and order size.</p>
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold/80">
                Delivery areas
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-body/60">
                {delivery.featured.join(", ")} and surrounding areas.
              </p>
              <Link
                href="/delivery"
                className="link-gold mt-1 inline-flex min-h-11 items-center text-[12.5px]"
              >
                See all delivery areas
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-8 border-t border-line py-9 sm:grid-cols-3">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold/80">{column.title}</p>
              <ul className="mt-1.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex min-h-9 items-center text-[13px] text-body/60 transition-colors hover:text-ivory"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-line py-5">
          {highlights.map((item) => (
            <span
              key={item}
              className="border border-line px-2.5 py-1 text-[10px] tracking-[0.04em] text-body/60"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-body/60">
            © 2026 {brand.name} · {brand.city}, {brand.country}
          </p>
          <nav aria-label="Policies" className="flex flex-wrap gap-x-5 gap-y-2">
            {policyLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[11px] text-body/60 transition-colors hover:text-ivory"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
