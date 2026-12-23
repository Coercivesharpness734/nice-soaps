"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check } from "@/components/icons";

export function GoldClubForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [error, setError] = useState("");
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please tell us your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (!consent) {
      setError("Please tick the consent box so we can send your Gold Club details.");
      return;
    }

    setStatus("loading");
    // [PLACEHOLDER] Wire this form to the Gold Club mailing list or CRM at launch.
    timer.current = window.setTimeout(() => setStatus("success"), 700);
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="card-surface flex animate-fade-up flex-col items-start p-6 sm:p-8"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-gold">
          <Check className="h-5 w-5" />
        </span>
        <p className="mt-4 font-serif text-[24px] text-ivory">Welcome to the Gold Club.</p>
        <p className="mt-2 max-w-[42ch] text-[13.5px] leading-relaxed text-body/65">
          We&rsquo;ll send your points details and referral code to{" "}
          <span className="text-ivory">{email.trim()}</span>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="card-surface p-6 sm:p-8"
      aria-label="Join The Gold Club"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="club-name"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Full name
          </label>
          <input
            id="club-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="field"
          />
        </div>

        <div>
          <label
            htmlFor="club-email"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Email
          </label>
          <input
            id="club-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="field"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="club-phone"
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-body/60"
          >
            Phone <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="club-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+254 …"
            className="field"
          />
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2.5">
        <input
          id="club-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#C9A227]"
        />
        <label htmlFor="club-consent" className="text-[12px] leading-relaxed text-body/60">
          I agree to receive Gold Club updates about points, referrals and new batches, and
          I&rsquo;ve read the{" "}
          <Link href="/policies/privacy" className="link-gold">
            privacy policy
          </Link>
          . Unsubscribe anytime.
        </label>
      </div>

      <p
        role="alert"
        aria-live="polite"
        className="mt-3 min-h-[18px] text-[12px] text-[#E9A79B]"
      >
        {error}
      </p>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-gold mt-2 w-full disabled:opacity-70 sm:w-auto"
      >
        {status === "loading" ? "Joining…" : "Join The Gold Club"}
        {status !== "loading" && <ArrowRight className="h-4 w-4" />}
      </button>
    </form>
  );
}
