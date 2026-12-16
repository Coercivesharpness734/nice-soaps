"use client";

import { ArrowRight } from "@/components/icons";

export function ChatOpenButton({
  label = "Start a chat",
  className = "btn btn-gold w-full sm:w-auto",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent("nice-soaps:chat-open", { detail: { message: "" } }),
        )
      }
      className={className}
    >
      {label}
      <ArrowRight className="h-4 w-4" />
    </button>
  );
}
