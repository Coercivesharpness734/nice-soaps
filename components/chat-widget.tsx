"use client";

import { useEffect, useRef, useState } from "react";
import { Chat, Close, Gem, Send, Whatsapp } from "@/components/icons";
import { brand } from "@/lib/brand";

type Msg = { id: number; from: "shop" | "me"; text: string; time: string };

const initialMessages: Msg[] = [
  {
    id: 1,
    from: "shop",
    text: "Karibu! You're chatting with Nice Soaps. Ask about a bar, an order, a class — or a gift.",
    time: "Just now",
  },
  {
    id: 2,
    from: "shop",
    text: "We reply here during business hours: Mon–Sat, 9:00–18:00 EAT. You can also order directly on WhatsApp.",
    time: "Just now",
  },
];

const quickReplies = [
  "Order on WhatsApp",
  "Where is my order?",
  "Which soap for dry skin?",
  "Bulk order quote",
  "Soap-making classes",
];

function replyFor(text: string): string {
  const t = text.toLowerCase();
  if (t.includes("whatsapp") || t.includes("catalog"))
    return `You can order directly through WhatsApp on ${brand.whatsappNumber}: ${brand.whatsappCatalog}. It's the easiest way to ask about products and get faster order processing.`;
  if (
    t.includes("where is my") ||
    t.includes("my order") ||
    t.includes("order number") ||
    t.includes("track")
  )
    return "You'll receive order confirmations and updates by SMS or email. Share your order number, or the phone number you used, and I'll check it right here.";
  if (t.includes("bulk") || t.includes("discount") || t.includes("minimum") || t.includes("moq") || t.includes("wedding") || t.includes("hotel") || t.includes("corporate"))
    return "We welcome bulk orders and can offer competitive prices and special discounts depending on quantity. Minimum quantities may depend on the product and order requirements — tell me the product, quantity and delivery area, and I'll send a quote.";
  if (t.includes("deliver") || t.includes("area") || t.includes("kikuyu") || t.includes("limuru") || t.includes("ruaka") || t.includes("kiambu"))
    return "We aim to serve customers across Kenya, with delivery arranged by your location and order size. We currently deliver around Wangige, Limuru, Kikuyu, Kiambu, Ruaka and many nearby areas — the full list is on our Delivery & returns page.";
  if (t.includes("class") || t.includes("course") || t.includes("training") || t.includes("learn") || t.includes("enrol"))
    return "We offer professional soap-making and beauty-product manufacturing training. Our live classes run at the Westlands workshop in Nairobi or online, and the recorded course is self-paced. Each class has its own page under Training — tell me your level and I'll point you to the right one.";
  if (t.includes("dry") || t.includes("sensitive") || t.includes("skin"))
    return "For dry or sensitive skin, start with Goat Milk & Calendula. It's the gentlest bar we make. I can add one to your bag if you like.";
  if (t.includes("price") || t.includes("cost") || t.includes("how much"))
    return "Bars start at KES 1,200. Gift sets and classes are priced on their pages — I can also put a bundle together for you.";
  if (t.includes("gift"))
    return "Gift sets come wrapped with a hand-written note. Tell me the occasion and I'll help you choose.";
  return "Got it — I'll come back to you here. If we're away from the desk, we'll follow up by email so you're not left waiting.";
}

function stamp() {
  return new Date().toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" });
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>(initialMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number | null>(null);
  const nextId = useRef(3);

  const pushShopReply = (text: string) => {
    setTyping(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        { id: nextId.current++, from: "shop", text: replyFor(text), time: stamp() },
      ]);
    }, 850);
  };

  const send = (text: string) => {
    const clean = text.trim().slice(0, 500);
    if (!clean) return;
    setMessages((m) => [
      ...m,
      { id: nextId.current++, from: "me", text: clean, time: stamp() },
    ]);
    setInput("");
    pushShopReply(clean);
  };

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ message?: string; reply?: string }>).detail;
      setOpen(true);
      if (detail?.message) {
        const message = detail.message.slice(0, 800);
        const reply = (
          detail.reply ??
          "Thank you — I have your order here. The team will confirm availability, delivery and payment details in this thread."
        ).slice(0, 800);
        setMessages((m) => [
          ...m,
          { id: nextId.current++, from: "me", text: message, time: stamp() },
          {
            id: nextId.current++,
            from: "shop",
            text: reply,
            time: stamp(),
          },
        ]);
      }
    };
    window.addEventListener("nice-soaps:chat-open", onOpen);
    return () => window.removeEventListener("nice-soaps:chat-open", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  return (
    <>
      <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
        {!open && (
          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-ink text-gold shadow-[0_10px_40px_rgba(0,0,0,0.55)] transition-all duration-300 hover:bg-gold hover:text-ink hover:shadow-[0_0_32px_rgba(201,162,39,0.35)]"
            aria-label={`Order on WhatsApp at ${brand.whatsappNumber}`}
          >
            <Whatsapp className="h-6 w-6" />
          </a>
        )}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-gold text-ink shadow-[0_10px_40px_rgba(0,0,0,0.55)] transition-all duration-300 hover:bg-gold-hover hover:shadow-[0_0_32px_rgba(201,162,39,0.35)]"
          aria-label={open ? "Close chat" : "Chat with Nice Soaps"}
          aria-expanded={open}
          aria-controls="chat-panel"
        >
          {open ? <Close className="h-5 w-5" /> : <Chat className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div
          id="chat-panel"
          role="dialog"
          aria-label="Chat with Nice Soaps"
          className="fixed bottom-[92px] left-4 right-4 z-[90] flex max-h-[min(640px,calc(100svh-120px))] animate-menu-in flex-col overflow-hidden rounded-xl border border-line bg-card shadow-[0_30px_80px_rgba(0,0,0,0.7)] sm:bottom-[96px] sm:left-auto sm:right-6 sm:w-[384px]"
        >
          <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-[#121212] text-gold">
                <Gem className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[14px] leading-tight text-ivory">Nice Soaps</p>
                <p className="mt-1 flex items-center gap-1.5 text-[11px] leading-tight text-body/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                  Usually replies in a few hours
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="-mr-1.5 flex h-9 w-9 items-center justify-center rounded-full text-body/60 transition-colors hover:text-ivory"
              aria-label="Close chat"
            >
              <Close className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 border-b border-line bg-[#101010] px-4 py-2 text-[10.5px] text-body/60">
            {brand.hours} · {brand.city}
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto bg-[#0f0f0f] px-4 py-4"
            aria-live="polite"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                    msg.from === "me"
                      ? "rounded-br-sm bg-gold text-ink"
                      : "rounded-bl-sm border border-line bg-[#1b1b1b] text-body"
                  }`}
                >
                  {msg.text}
                  <span
                    className={`mt-1.5 block text-[9.5px] ${
                      msg.from === "me" ? "text-ink/55" : "text-body/60"
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm border border-line bg-[#1b1b1b] px-4 py-3">
                  <span className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold/70"
                        style={{ animationDelay: `${i * 150}ms` }}
                      />
                    ))}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-line bg-[#121212] px-3 py-2.5">
            {quickReplies.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                disabled={typing}
                className="shrink-0 rounded-full border border-line px-3 py-1.5 text-[11.5px] text-body/80 transition-colors hover:border-gold/50 hover:text-ivory disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-line bg-[#121212] p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Write a message…"
              maxLength={500}
              aria-label="Message"
              className="h-11 flex-1 rounded-full border border-line bg-ink px-4 text-[14px] text-ivory outline-none placeholder:text-body/60 focus:border-gold/60"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-colors hover:bg-gold-hover disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <p className="border-t border-line bg-[#101010] px-4 py-2 text-center text-[10px] leading-snug text-body/60">
            Order updates by SMS or email.{" "}
            <a
              href={brand.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline-offset-2 hover:underline"
            >
              Order on WhatsApp
            </a>
          </p>
        </div>
      )}
    </>
  );
}
