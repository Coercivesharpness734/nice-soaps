"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/cart-context";
import { SoapArt } from "@/components/soap-art";
import { Bag, Chat, Close, Minus, Plus, Whatsapp } from "@/components/icons";
import { formatPrice, whatsappOrderUrl } from "@/lib/brand";

export function CartDrawer() {
  const { lines, count, subtotal, isOpen, closeCart, setQty, remove } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const orderLines = lines
    .map((line) => `• ${line.qty} × ${line.name} (${line.variantLabel}) — ${formatPrice(line.price * line.qty)}`)
    .join("\n");
  const orderSummary = `I'd like to order:\n${orderLines}\nSubtotal: ${formatPrice(subtotal)}`;
  const whatsappHref = whatsappOrderUrl(
    `Hello Nice Soaps, ${orderSummary}\nPlease confirm availability, delivery and payment.`,
  );

  const sendOrderToChat = () => {
    closeCart();
    window.dispatchEvent(
      new CustomEvent("nice-soaps:chat-open", {
        detail: { message: orderSummary },
      }),
    );
  };

  return (
    <div className="fixed inset-0 z-[95]">
      <div
        className="absolute inset-0 animate-fade-in bg-black/75 backdrop-blur-[2px]"
        onClick={closeCart}
        aria-hidden
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="absolute right-0 top-0 flex h-full w-full max-w-[440px] animate-drawer-in flex-col border-l border-line bg-card shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-line px-5 py-5">
          <div>
            <p className="eyebrow">Your bag</p>
            <h2 id="cart-title" className="mt-1.5 font-serif text-[26px] text-ivory">
              {count === 0 ? "Nothing yet" : `${count} ${count === 1 ? "bar" : "bars"}`}
            </h2>
          </div>
          <button
            ref={closeRef}
            onClick={closeCart}
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-body transition-colors hover:bg-white/5 hover:text-ivory"
            aria-label="Close cart"
          >
            <Close className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 text-gold">
                <Bag className="h-6 w-6" />
              </span>
              <p className="mt-5 font-serif text-[24px] text-ivory">A quiet, empty bag.</p>
              <p className="mt-2 max-w-[260px] text-[14px] leading-relaxed text-body/70">
                Six bars are waiting. Start with the charcoal one, or tell us about your skin and
                we&rsquo;ll choose for you.
              </p>
              <Link href="/shop" onClick={closeCart} className="btn btn-gold mt-7">
                Shop all soaps
              </Link>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-line">
                {lines.map((line) => (
                  <li key={line.key} className="flex gap-4 py-5">
                    <div className="relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-md border border-line bg-ink">
                      <SoapArt variant={line.art} label={line.name} className="h-full w-full" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-serif text-[17px] leading-tight text-ivory">
                            {line.name}
                          </p>
                          <p className="mt-1 text-[12.5px] text-body/70">{line.variantLabel}</p>
                        </div>
                        <p className="shrink-0 text-[14px] text-ivory">
                          {formatPrice(line.price * line.qty)}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-line">
                          <button
                            onClick={() => setQty(line.key, line.qty - 1)}
                            className="flex h-9 w-9 items-center justify-center rounded-full text-body transition-colors hover:text-gold"
                            aria-label={`Decrease quantity of ${line.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center text-[13px] text-ivory">{line.qty}</span>
                          <button
                            onClick={() => setQty(line.key, line.qty + 1)}
                            className="flex h-9 w-9 items-center justify-center rounded-full text-body transition-colors hover:text-gold"
                            aria-label={`Increase quantity of ${line.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => remove(line.key)}
                          className="py-2 text-[11px] uppercase tracking-[0.16em] text-body/60 transition-colors hover:text-gold"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="pb-2 pt-3 text-[12px] leading-relaxed text-body/60">
                Gift note or special request? Add it in the chat and we&rsquo;ll write it by hand.
              </p>
            </>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-line bg-[#121212] px-5 py-5">
            <div className="flex items-center justify-between text-[15px]">
              <span className="text-body">Subtotal</span>
              <span className="font-serif text-[22px] text-ivory">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-1 text-[12px] leading-relaxed text-body/60">
              Delivery is arranged by location and order size. We&rsquo;ll confirm it with you.
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeCart}
              className="btn btn-gold mt-4 w-full"
            >
              <Whatsapp className="h-4 w-4" />
              Order on WhatsApp
            </a>
            <button onClick={sendOrderToChat} className="btn btn-outline mt-2.5 w-full">
              <Chat className="h-4 w-4" />
              Send order in chat
            </button>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-body/60">
              No payment is taken here. We&rsquo;ll confirm availability, delivery and payment with
              you.
            </p>
            <button
              onClick={closeCart}
              className="mt-2 w-full py-2 text-[13px] text-body/70 transition-colors hover:text-ivory"
            >
              Continue shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
