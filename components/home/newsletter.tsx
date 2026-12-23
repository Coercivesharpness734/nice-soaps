"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check } from "@/components/icons";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [error, setError] = useState("");
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (!consent) {
      setError("Please tick the consent box so we can email you.");
      return;
    }

    setStatus("loading");
    // [PLACEHOLDER] Wire this to your mailing list (or Supabase) at Phase 2.
    timer.current = window.setTimeout(() => setStatus("success"), 700);
  };

  return (
    <section
      id="newsletter"
      className="border-b border-line py-16 sm:py-24"
      aria-labelledby="newsletter-title"
    >
      <div className="shell">
        <div className="mx-auto max-w-[42rem] text-center">
          <p className="eyebrow">The list</p>
          <h2
            id="newsletter-title"
            className="mt-3 text-balance text-[32px] leading-[1.03] sm:text-[44px]"
          >
            First access to new batches.
          </h2>
          <p className="mx-auto mt-4 max-w-[44ch] text-[14.5px] leading-relaxed text-body/65">
            New batches, new class dates, and first pick before they sell out. Twice a month, at
            most.
          </p>

          {status === "success" ? (
            <div
              role="status"
              className="animate-fade-up mx-auto mt-8 flex max-w-md flex-col items-center border border-gold/30 bg-[#141210] px-6 py-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-gold">
                <Check className="h-5 w-5" />
              </span>
              <p className="mt-4 font-serif text-[22px] text-ivory">You&rsquo;re on the list.</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-body/60">
                Watch your inbox for new batches and class dates.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="mx-auto mt-8 max-w-md text-left" noValidate>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "newsletter-error" : undefined}
                  className="field flex-1"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn btn-gold shrink-0 disabled:opacity-70"
                >
                  {status === "loading" ? "Joining…" : "Join the list"}
                  {status !== "loading" && <ArrowRight className="h-4 w-4" />}
                </button>
              </div>

              <div className="mt-4 flex items-start gap-2.5">
                <input
                  id="newsletter-consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#C9A227]"
                />
                <label
                  htmlFor="newsletter-consent"
                  className="text-[12px] leading-relaxed text-body/60"
                >
                  I agree to receive occasional emails about products and classes, and I&rsquo;ve
                  read the{" "}
                  <Link href="/policies/privacy" className="link-gold">
                    privacy policy
                  </Link>
                  . Unsubscribe anytime.
                </label>
              </div>

              <p
                id="newsletter-error"
                role="alert"
                aria-live="polite"
                className="mt-3 min-h-[18px] text-[12px] text-[#E9A79B]"
              >
                {error}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
