import Link from "next/link";
import { BrandLockup } from "@/components/brand-lockup";
import { Instagram, Music, Whatsapp } from "@/components/icons";
import { brand } from "@/lib/brand";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "Best sellers", href: "/shop" },
      { label: "The Deep Clean Collection", href: "/shop#collections" },
      { label: "The Glow Collection", href: "/shop#collections" },
      { label: "Gift sets", href: "/shop#collections" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Live classes", href: "/training" },
      { label: "Recorded courses", href: "/training" },
      { label: "Starter kits", href: "/training" },
      { label: "Certificates", href: "/training" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Chat with us", href: "/contact#chat" },
      { label: "FAQ", href: "/contact#faq" },
      { label: "Bulk orders", href: "/contact#custom" },
    ],
  },
];

const policyLinks = [
  { label: "Privacy", href: "/policies#privacy" },
  { label: "Terms", href: "/policies#terms" },
  { label: "Delivery & returns", href: "/policies#delivery" },
  { label: "Cookies", href: "/policies#cookies" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#0e0e0e]">
      <div className="shell pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <BrandLockup />
            <p className="mt-5 max-w-[38ch] text-[13.5px] leading-relaxed text-body/60">
              Handmade soap and soap-making classes in Nairobi, Kenya.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={brand.social.instagram}
                aria-label="Nice Soaps on Instagram"
                className="flex h-11 w-11 items-center justify-center border border-line text-body/60 transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={brand.social.tiktok}
                aria-label="Nice Soaps on TikTok"
                className="flex h-11 w-11 items-center justify-center border border-line text-body/60 transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Music className="h-4 w-4" />
              </a>
              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Nice Soaps on WhatsApp"
                className="flex h-11 w-11 items-center justify-center border border-line text-body/60 transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Whatsapp className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold/80">Visit</p>
              <address className="mt-3 space-y-2 text-[13px] not-italic leading-relaxed text-body/60">
                <p>{brand.address}</p>
                <p>{brand.hours}</p>
                <p className="text-body/60">Workshop visits by appointment.</p>
              </address>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold/80">Talk</p>
              <div className="mt-3 space-y-2 text-[13px] leading-relaxed text-body/60">
                <p>{brand.phone}</p>
                <p>{brand.email}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-8 border-t border-line py-9 sm:grid-cols-3">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold/80">{column.title}</p>
              <ul className="mt-1.5">
                {column.links.map((link) => (
                  <li key={link.label}>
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
          {["M-Pesa", "Visa", "Mastercard"].map((method) => (
            <span
              key={method}
              className="border border-line px-2.5 py-1 text-[10px] tracking-[0.04em] text-body/60"
            >
              {method}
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
