"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Whatsapp } from "@/components/icons";
import { formatPrice, whatsappOrderUrl } from "@/lib/brand";

export function EnrolForm({
  title,
  level,
  price,
}: {
  title: string;
  level: string;
  price: number;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferred, setPreferred] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const message = [
    `Hi Nice Soaps, I'd like to enrol in "${title}" (${level}) — ${formatPrice(price)}.`,
    name.trim() && `Name: ${name.trim()}`,
    email.trim() && `Email: ${email.trim()}`,
    phone.trim() && `Phone: ${phone.trim()}`,
    preferred.trim() && `Preferred date: ${preferred.trim()}`,
    notes.trim() && `Notes: ${notes.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = whatsappOrderUrl(message);

  const validate = () => {
    if (!name.trim()) return "Please tell us your name.";
    if (!email.trim() && !phone.trim())
      return "Add an email address or phone number so we can reach you.";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
      return "Enter a valid email address.";
    if (phone.trim() && phone.replace(/\D/g, "").length < 7)
      return "Enter a valid phone number.";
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

  return (
    <form
      onSubmit={submit}
      noValidate
      className="card-surface p-6 sm:p-8"
      aria-label={`Enrol in ${title}`}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="enrol-name"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Full name
          </label>
          <input
            id="enrol-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="field"
            aria-invalid={Boolean(error && !name.trim())}
          />
        </div>

        <div>
          <label
            htmlFor="enrol-email"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Email
          </label>
          <input
            id="enrol-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="field"
          />
        </div>

        <div>
          <label
            htmlFor="enrol-phone"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Phone
          </label>
          <input
            id="enrol-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+254 …"
            className="field"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="enrol-date"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Preferred date or intake <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="enrol-date"
            type="text"
            value={preferred}
            onChange={(e) => setPreferred(e.target.value)}
            placeholder="e.g. next Saturday, or the next monthly class"
            className="field"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="enrol-notes"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Anything we should know? <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <textarea
            id="enrol-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Your experience level, questions or accessibility needs"
            className="field min-h-[104px] resize-y"
          />
        </div>
      </div>

      <p className="mt-4 max-w-[52ch] text-[12px] leading-relaxed text-body/60">
        Add an email address or phone number so we can reach you. We only use these details to
        arrange your class — see our{" "}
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

      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-gold w-full sm:w-auto">
          <Whatsapp className="h-4 w-4" />
          Send enrolment request
          <ArrowRight className="h-4 w-4" />
        </button>
        <p className="text-[11.5px] leading-relaxed text-body/60">
          Opens WhatsApp with your request ready to send. Payment details are confirmed when you
          enrol.
        </p>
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
              open your enrolment request again
            </a>
            .
          </span>
        </div>
      )}
    </form>
  );
}
