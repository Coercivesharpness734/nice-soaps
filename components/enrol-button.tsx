"use client";

import { ArrowRight } from "@/components/icons";

export function EnrolButton({ title, level }: { title: string; level: string }) {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent("nice-soaps:chat-open", {
            detail: {
              message: `I'd like to enrol in "${title}" (${level}). Could you send me the next steps?`,
              reply: `Thanks — I've noted your interest in "${title}" (${level}). We'll confirm availability and payment details with you here.`,
            },
          }),
        )
      }
      className="flex min-h-[44px] items-center gap-1.5 border border-gold/45 px-4 text-[10px] uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-ink"
    >
      Enrol
      <ArrowRight className="h-3.5 w-3.5" />
    </button>
  );
}
