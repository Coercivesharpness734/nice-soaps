import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHero } from "@/components/page-hero";

export function PolicyDocument({
  title,
  description,
  lastUpdated,
  children,
}: {
  title: string;
  description: string;
  lastUpdated: string;
  children: ReactNode;
}) {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Policies", href: "/policies" },
          { label: title },
        ]}
      />
      <PageHero eyebrow="Policies" title={title} description={description} />

      <article className="shell max-w-[52rem] py-14 sm:py-20">
        <p className="text-[11px] uppercase tracking-[0.18em] text-body/60">
          Last updated: {lastUpdated}
        </p>
        <div className="mt-8 space-y-10 text-[14.5px] leading-[1.75] text-body/70">
          {children}
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
          <Link href="/policies" className="link-gold text-[13px]">
            ← All policies
          </Link>
          <Link href="/contact" className="link-gold text-[13px]">
            Contact us
          </Link>
          <Link href="/faq" className="link-gold text-[13px]">
            Read the FAQ
          </Link>
        </div>
      </article>
    </>
  );
}

export function PolicySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="text-[24px] leading-tight sm:text-[28px]">{title}</h2>
      <div className="mt-3 space-y-4">{children}</div>
    </section>
  );
}
