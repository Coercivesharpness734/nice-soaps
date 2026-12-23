"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Chat, Check, Whatsapp } from "@/components/icons";
import { whatsappOrderUrl } from "@/lib/brand";

const productOptions = [
  "Bar soaps (mixed range)",
  "Turmeric, Aloe Vera, Neem, Carrot, Papaya or Charcoal soaps",
  "Herbal or organic soaps",
  "Customised beauty or bathing soaps",
  "Liquid soaps or shower gels",
  "Shampoos, lotions or body oils",
  "Gift sets, wedding favours or corporate gifts",
  "Something else",
];

export function BulkQuoteForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [area, setArea] = useState("");
  const [neededBy, setNeededBy] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const message = [
    "Hi Nice Soaps, I'd like a quote for a bulk or custom order.",
    name.trim() && `Name: ${name.trim()}`,
    contact.trim() && `Phone or email: ${contact.trim()}`,
    product && `Product: ${product}`,
    quantity.trim() && `Quantity: ${quantity.trim()}`,
    area.trim() && `Delivery area: ${area.trim()}`,
    neededBy.trim() && `Needed by: ${neededBy.trim()}`,
    notes.trim() && `Notes: ${notes.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = whatsappOrderUrl(message);

  const validate = () => {
    if (!name.trim()) return "Please tell us your name.";
    if (!contact.trim()) return "Add a phone number or email so we can send your quote.";
    if (!product) return "Choose the product or range you are interested in.";
    if (!quantity.trim()) return "Tell us the quantity you have in mind.";
    return "";
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const nextError = validate();
    if (nextError) {
      setError(nextError);
      setSubmitted(false);
      return;
    }
    setError("");
    setSubmitted(true);
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  const sendToChat = () => {
    const nextError = validate();
    if (nextError) {
      setError(nextError);
      setSubmitted(false);
      return;
    }
    setError("");
    window.dispatchEvent(
      new CustomEvent("nice-soaps:chat-open", {
        detail: {
          message,
          reply:
            "Thanks — I've got your brief. We welcome bulk orders and can offer competitive prices and special discounts depending on quantity. We'll confirm minimum quantities, delivery and payment details with you here.",
        },
      }),
    );
  };

  return (
    <form
      onSubmit={submit}
      noValidate
      className="card-surface p-6 sm:p-8"
      aria-label="Request a bulk or custom quote"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-name"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Your name
          </label>
          <input
            id="quote-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name or business"
            className="field"
          />
        </div>

        <div>
          <label
            htmlFor="quote-contact"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Phone or email
          </label>
          <input
            id="quote-contact"
            type="text"
            autoComplete="tel"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="+254 … or you@example.com"
            className="field"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="quote-product"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Product or range
          </label>
          <select
            id="quote-product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="field appearance-none"
          >
            <option value="">Choose a product or range</option>
            {productOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="quote-quantity"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Quantity
          </label>
          <input
            id="quote-quantity"
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 100 bars, 20 gift sets"
            className="field"
          />
        </div>

        <div>
          <label
            htmlFor="quote-area"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Delivery area <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="quote-area"
            type="text"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="Town or area"
            className="field"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="quote-date"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Needed by <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="quote-date"
            type="text"
            value={neededBy}
            onChange={(e) => setNeededBy(e.target.value)}
            placeholder="e.g. mid-March, or a wedding date"
            className="field"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="quote-notes"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Notes <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <textarea
            id="quote-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Labels, gift notes, packaging or anything else we should know"
            className="field min-h-[104px] resize-y"
          />
        </div>
      </div>

      <p className="mt-4 max-w-[54ch] text-[12px] leading-relaxed text-body/60">
        We only use these details to prepare your quote — see our{" "}
        <Link href="/policies/privacy" className="link-gold">
          privacy policy
        </Link>
        .
      </p>

      <p
        role="alert"
        aria-live="polite"
        className="mt-3 min-h-[18px] text-[12px] text-[#E9A79B]"
      >
        {error}
      </p>

      <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
        <button type="submit" className="btn btn-gold w-full sm:w-auto">
          <Whatsapp className="h-4 w-4" />
          Request quote on WhatsApp
          <ArrowRight className="h-4 w-4" />
        </button>
        <button type="button" onClick={sendToChat} className="btn btn-outline w-full sm:w-auto">
          <Chat className="h-4 w-4" />
          Send in site chat
        </button>
      </div>

      {submitted && !error && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 border border-gold/30 bg-[#141210] px-4 py-3 text-[12.5px] leading-relaxed text-body/75"
        >
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          <span>
            WhatsApp should open in a new tab. If it didn&rsquo;t,{" "}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="link-gold"
            >
              open your quote request again
            </a>
            .
          </span>
        </div>
      )}
    </form>
  );
}
