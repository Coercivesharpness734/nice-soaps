"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLockup } from "@/components/brand-lockup";
import { useCart } from "@/components/cart-context";
import { ArrowRight, Bag, Chat, Close, Menu, Whatsapp } from "@/components/icons";
import { brand } from "@/lib/brand";
import { navLinks } from "@/lib/products";

export function Header() {
  const { count, openCart } = useCart();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const onShop = isActive("/shop");

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const openChat = () => {
    setMenuOpen(false);
    window.dispatchEvent(
      new CustomEvent("nice-soaps:chat-open", { detail: { message: "" } }),
    );
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur-md">
        <div className="shell flex h-16 items-center justify-between gap-4 md:h-[76px]">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setMenuOpen(true)}
              className="-ml-2.5 flex h-11 w-11 items-center justify-center rounded-full text-ivory transition-colors hover:bg-white/5 lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <BrandLockup />
          </div>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[13.5px] tracking-[0.02em] transition-colors hover:text-ivory ${
                    active ? "text-gold" : "text-body"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-gold transition-all duration-300 ${
                      active ? "w-5 opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={openCart}
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-ivory transition-colors hover:bg-white/5"
              aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <Bag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold leading-none text-ink">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </button>
            {!onShop && (
              <Link href="/shop" className="btn btn-gold ml-1 hidden h-10 min-h-0 px-5 text-[13px] md:inline-flex">
                Shop now
              </Link>
            )}
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[80] flex animate-fade-in flex-col bg-ink lg:hidden"
        >
          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <BrandLockup />
            <button
              onClick={() => setMenuOpen(false)}
              className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-ivory"
              aria-label="Close menu"
            >
              <Close className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-8">
            <p className="eyebrow">Menu</p>
            <div className="mt-5 flex flex-col">
              {navLinks.map((link, i) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="group flex items-center justify-between border-b border-line py-4"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className={`text-[10px] tracking-[0.2em] ${active ? "text-gold" : "text-gold/80"}`}>
                        0{i + 1}
                      </span>
                      <span
                        className={`font-serif text-[29px] leading-none ${
                          active ? "text-gold" : "text-ivory"
                        }`}
                      >
                        {link.label}
                      </span>
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 transition-colors ${
                        active ? "text-gold" : "text-body/60 group-hover:text-gold"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {!onShop && (
              <Link
                href="/shop"
                onClick={() => setMenuOpen(false)}
                className="btn btn-gold mt-8 w-full"
              >
                Shop now
              </Link>
            )}
            <button onClick={openChat} className="btn btn-outline mt-3 w-full">
              <Chat className="h-4 w-4" />
              Chat with us
            </button>

            <div className="mt-9 space-y-3 text-[13px] leading-relaxed text-body/70">
              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-3 text-gold"
              >
                <Whatsapp className="h-4 w-4 shrink-0" />
                Order on WhatsApp · {brand.whatsappNumber}
              </a>
              <p>Delivery is arranged across Kenya by your location and order size.</p>
              <p>{brand.hours}</p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
