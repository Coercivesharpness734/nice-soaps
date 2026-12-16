"use client";

import { AtelierArt } from "@/components/soap-art";
import { ArrowRight, Calendar, Check, Play } from "@/components/icons";
import { formatPrice } from "@/lib/brand";
import { courses, type Course } from "@/lib/products";

function openCourseChat(course: Course) {
  window.dispatchEvent(
    new CustomEvent("nice-soaps:chat-open", {
      detail: {
        message: `I'd like to enrol in "${course.title}" (${course.level}). Could you send me the next steps?`,
      },
    }),
  );
}

export function Academy() {
  return (
    <section
      id="training"
      className="border-b border-line py-16 sm:py-24"
      aria-labelledby="academy-title"
    >
      <div className="shell">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="relative order-1 overflow-hidden border border-line bg-[#0f0f0f] lg:order-none">
            <div className="aspect-[4/3]">
              <AtelierArt className="h-full w-full" />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-5 pb-4 pt-14">
              <div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-gold">
                  The workshop
                </p>
                <p className="mt-1 font-serif text-[19px] leading-none text-ivory">
                  Westlands, Nairobi
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">Nice Soaps Academy</p>
            <h2
              id="academy-title"
              className="mt-3 max-w-[15ch] text-balance text-[32px] leading-[1.02] sm:text-[46px]"
            >
              Learn to make soap like a pro.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-body/70">
              Learn the full cold-process method with us — at the Nairobi workshop or from your own
              kitchen. Small groups, real ingredients, and a bar you take home.
            </p>

            <ul className="mt-6 space-y-2.5">
              {[
                "Small groups, hands-on",
                "Take home what you make",
                "Ask questions as you go",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[13.5px] text-body/75">
                  <Check className="h-3.5 w-3.5 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>

            <button
              onClick={() => openCourseChat(courses[0])}
              className="btn btn-gold mt-7 w-full sm:w-auto"
            >
              Enrol now
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-3 text-[11px] text-body/60">
              Every class begins with lye safety. No experience needed.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {courses.map((course) => (
            <article key={course.id} className="card-surface flex flex-col p-5 sm:p-6">
              <div className="flex min-h-[34px] items-center justify-between gap-3">
                <span className="border border-gold/30 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-gold/90">
                  {course.level}
                </span>
                <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-body/60">
                  {course.format === "live" ? (
                    <Calendar className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                  {course.format === "live" ? "Live" : "Recorded"}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-[21px] leading-snug text-ivory">
                {course.title}
              </h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-body/60">{course.meta}</p>

              <ul className="mt-4 space-y-1.5">
                {course.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[12px] text-body/60">
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-gold/80" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto border-t border-line pt-4">
                <p className="flex items-center gap-1.5 text-[11px] text-gold/80">
                  <Calendar className="h-3.5 w-3.5" />
                  {course.next}
                </p>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="font-serif text-[24px] leading-none text-ivory">
                    {formatPrice(course.price)}
                  </span>
                  <button
                    onClick={() => openCourseChat(course)}
                    className="flex min-h-[44px] items-center gap-1.5 border border-gold/45 px-4 text-[10px] uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-ink"
                  >
                    Enrol
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
