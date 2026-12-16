import type { ReactNode } from "react";
import { NiceSoapsMark } from "@/components/brand-mark";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative isolate overflow-hidden border-b border-line"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.10),transparent_65%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-[linear-gradient(120deg,transparent_30%,rgba(201,162,39,0.05)_50%,transparent_70%)] lg:block"
      />
      <NiceSoapsMark
        className="pointer-events-none absolute right-12 top-1/2 hidden h-64 w-64 -translate-y-1/2 text-gold/[0.08] lg:block"
      />

      <div className="shell relative pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="animate-fade-up">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-7 bg-gold/70" aria-hidden />
            {eyebrow}
          </p>
          <h1
            id="page-title"
            className="mt-4 max-w-[16ch] text-balance text-[40px] leading-[0.98] text-ivory sm:text-[54px] lg:text-[62px]"
          >
            {title}
          </h1>
          <p className="mt-5 max-w-[56ch] text-pretty text-[16px] leading-relaxed text-body/85 sm:text-[17px]">
            {description}
          </p>
          {children && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">{children}</div>
          )}
        </div>
      </div>
    </section>
  );
}
