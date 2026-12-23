import type { Metadata } from "next";
import Link from "next/link";
import { GoldClubForm } from "@/components/gold-club-form";
import { PageHero } from "@/components/page-hero";
import { ArrowRight, Gem, Sparkle, Star } from "@/components/icons";

export const metadata: Metadata = {
  title: "The Gold Club | Nice Soaps",
  description:
    "Join The Gold Club from Nice Soaps — earn points on every order, refer a friend and get first access to new batches before they sell out.",
  alternates: { canonical: "/gold-club" },
};

const steps = [
  {
    icon: Star,
    number: "01",
    title: "Earn points",
    copy: "Collect points on every order you place on WhatsApp or through the site.",
  },
  {
    icon: Sparkle,
    number: "02",
    title: "Refer a friend",
    copy: "Share your referral code — when a friend orders, you both get rewarded.",
  },
  {
    icon: Gem,
    number: "03",
    title: "First access",
    copy: "Hear about new batches and class dates before they go public.",
  },
];

export default function GoldClubPage() {
  return (
    <>
      <PageHero
        eyebrow="The Gold Club"
        title={
          <>
            A little <span className="italic">gold</span> back.
          </>
        }
        description="Points on what you buy, a referral code for a friend, and the first look at new batches before they sell out."
      >
        <Link href="/shop" className="btn btn-gold w-full sm:w-auto">
          Shop the soaps
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="border-b border-line py-16 sm:py-24" aria-labelledby="club-steps-title">
        <div className="shell">
          <div className="max-w-[38rem]">
            <p className="eyebrow">How it works</p>
            <h2
              id="club-steps-title"
              className="mt-3 text-balance text-[30px] leading-[1.02] sm:text-[40px]"
            >
              Three simple perks.
            </h2>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map(({ icon: Icon, number, title, copy }) => (
              <li key={title} className="card-surface flex flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-gold/25 text-gold">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] tracking-[0.2em] text-gold/80">{number}</span>
                </div>
                <h3 className="mt-4 font-serif text-[22px] leading-snug text-ivory">{title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-body/65">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line py-16 sm:py-24" aria-labelledby="club-join-title">
        <div className="shell grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">Join the club</p>
            <h2
              id="club-join-title"
              className="mt-3 max-w-[14ch] text-balance text-[32px] leading-[1.02] sm:text-[42px]"
            >
              Join The Gold Club.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[14.5px] leading-relaxed text-body/70">
              Membership is free. Tell us where to send your points balance, referral code and
              early access notes, and we&rsquo;ll take it from there.
            </p>
            <p className="mt-4 max-w-[46ch] text-[12.5px] leading-relaxed text-body/60">
              We&rsquo;ll only email you about Gold Club points, referrals and new batches. You can
              unsubscribe at any time. Read our{" "}
              <Link href="/policies/privacy" className="link-gold">
                privacy policy
              </Link>
              .
            </p>
          </div>

          <GoldClubForm />
        </div>
      </section>
    </>
  );
}
