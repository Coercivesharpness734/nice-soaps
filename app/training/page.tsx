import type { Metadata } from "next";
import Link from "next/link";
import { AtelierArt } from "@/components/soap-art";
import { PageHero } from "@/components/page-hero";
import { ArrowRight, Calendar, Check, Clock, MapPin, Play, Whatsapp } from "@/components/icons";
import { formatPrice, whatsappOrderUrl } from "@/lib/brand";
import { courses } from "@/lib/products";

export const metadata: Metadata = {
  title: "Soap-Making Classes in Nairobi | Nice Soaps",
  description:
    "Soap-making training with Nice Soaps in Westlands, Nairobi or online: a one-day beginner class, a half-day milk and colour class, and a 12-lesson recorded course, plus entrepreneurial skills for aspiring makers.",
  alternates: { canonical: "/training" },
};

const classFacts = [
  "Live classes: one day or a half day, in small groups",
  "Recorded course: 12 lessons, self-paced",
  "All oils, butters, moulds and safety gear provided",
];

export default function TrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="Training"
        title={
          <>
            Learn to make soap <span className="italic">properly</span>.
          </>
        }
        description="Hands-on soap-making classes in Westlands, Nairobi or online — a one-day beginner class, a half-day milk and colour class, and a 12-lesson recorded course. Every class starts with lye safety and sends you home with soap you made."
      >
        <a
          href={whatsappOrderUrl(
            "Hi Nice Soaps, I'd like help choosing a soap-making class.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-gold w-full sm:w-auto"
        >
          <Whatsapp className="h-4 w-4" />
          Ask about classes
        </a>
      </PageHero>

      <section
        id="classes"
        className="border-b border-line py-16 sm:py-24"
        aria-labelledby="classes-title"
      >
        <div className="shell">
          <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <div className="relative overflow-hidden border border-line bg-[#0f0f0f]">
              <div className="aspect-[4/3]">
                <AtelierArt className="h-full w-full" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-5 pb-4 pt-14">
                <p className="text-[9px] uppercase tracking-[0.22em] text-gold">The workshop</p>
                <p className="mt-1 font-serif text-[19px] leading-none text-ivory">
                  Westlands, Nairobi
                </p>
              </div>
            </div>

            <div>
              <p className="eyebrow">Classes &amp; courses</p>
              <h2
                id="classes-title"
                className="mt-3 max-w-[15ch] text-balance text-[32px] leading-[1.02] sm:text-[46px]"
              >
                Three ways to learn.
              </h2>
              <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-body/70">
                Join a hands-on class at the workshop or online, or work through the recorded
                course at your own pace. Every option starts with lye safety and ends with soap
                you made yourself — part of the professional training that helps aspiring
                entrepreneurs establish their own soap and beauty-product businesses.
              </p>

              <ul className="mt-6 space-y-2.5">
                {classFacts.map((fact) => (
                  <li key={fact} className="flex items-center gap-2.5 text-[13.5px] text-body/75">
                    <Check className="h-3.5 w-3.5 shrink-0 text-gold" />
                    {fact}
                  </li>
                ))}
              </ul>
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
                <p className="mt-2 text-[13px] leading-relaxed text-body/65">{course.summary}</p>

                <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-[12.5px] leading-snug text-body/70">
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                    <div>
                      <dt className="sr-only">Duration</dt>
                      <dd>{course.duration}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                    <div>
                      <dt className="sr-only">Where</dt>
                      <dd>{course.where}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                    <div>
                      <dt className="sr-only">Schedule</dt>
                      <dd>{course.schedule}</dd>
                    </div>
                  </div>
                </dl>

                <ul className="mt-4 space-y-1.5">
                  {course.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[12px] text-body/60">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-gold/80" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto border-t border-line pt-4">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-body/60">Class fee</p>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <span className="font-serif text-[24px] leading-none text-ivory">
                      {formatPrice(course.price)}
                    </span>
                    <Link
                      href={`/training/${course.slug}`}
                      className="flex min-h-[44px] items-center gap-1.5 border border-gold/45 px-4 text-[10px] uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-ink"
                    >
                      View class
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 max-w-[64ch] text-[12px] leading-relaxed text-body/60">
            Live classes run monthly on Saturdays; the next available date is confirmed when you
            enquire. Each class has its own page with full details and an enrolment form.
            Payment details are confirmed with you when you enrol.
          </p>
        </div>
      </section>
    </>
  );
}
