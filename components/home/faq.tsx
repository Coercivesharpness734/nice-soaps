"use client";

import { useState } from "react";
import { ChevronDown } from "@/components/icons";
import { faqs } from "@/lib/products";

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      aria-label="Frequently asked questions"
      className="border-b border-line py-16 sm:py-24"
    >
      <div className="shell max-w-[56rem]">
        <div className="border-t border-line">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b border-line">
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="font-serif text-[18px] leading-snug text-ivory sm:text-[20px]">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                        isOpen
                          ? "border-gold/60 text-gold"
                          : "border-line text-body/60"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className="animate-menu-in pb-5 pr-10 text-[13.5px] leading-relaxed text-body/60"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
