import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHero } from "@/components/page-hero";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  MapPin,
  Play,
  Whatsapp,
} from "@/components/icons";
import { formatPrice, whatsappOrderUrl } from "@/lib/brand";
import { courses, type Course } from "@/lib/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};

  return {
    title: `${course.title} | Nice Soaps Training`,
    description: `${course.summary} ${course.duration}. ${course.where}.`,
    alternates: { canonical: `/training/${course.slug}` },
  };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const others = courses.filter((item) => item.slug !== course.slug);
  const enrolHref = `/training/${course.slug}/enrol`;
  const formatLabel = course.format === "live" ? "Live class" : "Recorded course";

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Training", href: "/training" },
          { label: course.title },
        ]}
      />

      <PageHero
        eyebrow={`Training · ${formatLabel}`}
        title={course.title}
        description={course.summary}
      >
        <Link href={enrolHref} className="btn btn-gold w-full sm:w-auto">
          Enrol in this class
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href={whatsappOrderUrl(`Hi Nice Soaps, I have a question about "${course.title}".`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline w-full sm:w-auto"
        >
          <Whatsapp className="h-4 w-4" />
          Ask a question
        </a>
      </PageHero>

      <section
        className="border-b border-line py-16 sm:py-24"
        aria-labelledby="course-learn-title"
      >
        <div className="shell grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow">What you&rsquo;ll learn</p>
            <h2
              id="course-learn-title"
              className="mt-3 max-w-[15ch] text-balance text-[32px] leading-[1.02] sm:text-[44px]"
            >
              Skills you leave with.
            </h2>
            <ol className="mt-8 border-t border-line">
              {course.learn.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-b border-line py-4 sm:gap-5 sm:py-5"
                >
                  <span className="pt-1 text-[11px] tracking-[0.2em] text-gold/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] leading-relaxed text-body/80">{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="card-surface flex flex-col p-6 sm:p-8" aria-label="Class details">
            <p className="eyebrow">Class details</p>
            <dl className="mt-5 space-y-4 border-t border-line pt-5 text-[13.5px] leading-snug">
              <div className="flex items-start justify-between gap-4">
                <dt className="flex items-center gap-2 text-body/60">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-gold" />
                  Level
                </dt>
                <dd className="text-right text-body/85">{course.level}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="flex items-center gap-2 text-body/60">
                  {course.format === "live" ? (
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-gold" />
                  ) : (
                    <Play className="h-3.5 w-3.5 shrink-0 text-gold" />
                  )}
                  Format
                </dt>
                <dd className="text-right text-body/85">{formatLabel}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="flex items-center gap-2 text-body/60">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-gold" />
                  Duration
                </dt>
                <dd className="text-right text-body/85">{course.duration}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="flex items-center gap-2 text-body/60">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
                  Where
                </dt>
                <dd className="text-right text-body/85">{course.where}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="flex items-center gap-2 text-body/60">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-gold" />
                  Schedule
                </dt>
                <dd className="text-right text-body/85">{course.schedule}</dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-line pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[10px] uppercase tracking-[0.16em] text-body/60">
                  Class fee
                </span>
                <span className="font-serif text-[30px] leading-none text-ivory">
                  {formatPrice(course.price)}
                </span>
              </div>
              <Link href={enrolHref} className="btn btn-gold mt-4 w-full">
                Enrol in this class
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-3 text-[11.5px] leading-relaxed text-body/60">
                Payment details and the next available date are confirmed when you enrol.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section
        className="border-b border-line py-16 sm:py-24"
        aria-labelledby="course-fit-title"
      >
        <div className="shell grid gap-4 md:grid-cols-2">
          <div className="card-surface p-6 sm:p-8">
            <p className="eyebrow">Who it&rsquo;s for</p>
            <h2
              id="course-fit-title"
              className="mt-3 text-balance text-[28px] leading-tight sm:text-[34px]"
            >
              A good fit if&hellip;
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-body/70">
              {course.suitable}
            </p>
            <p className="mt-5 max-w-[46ch] text-[12.5px] leading-relaxed text-body/60">
              Small groups keep the class practical, so every question gets time. Not sure whether
              this is your level?{" "}
              <a
                href={whatsappOrderUrl(`Hi Nice Soaps, is "${course.title}" right for my level?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-gold"
              >
                Ask us on WhatsApp
              </a>
              .
            </p>
          </div>

          <div className="card-surface p-6 sm:p-8">
            <p className="eyebrow">What&rsquo;s included</p>
            <h2 className="mt-3 text-balance text-[28px] leading-tight sm:text-[34px]">
              Set up for you.
            </h2>
            <ul className="mt-4 space-y-3">
              {course.includes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[14px] leading-relaxed text-body/75"
                >
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-14 sm:py-20" aria-labelledby="course-others-title">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[34rem]">
              <p className="eyebrow">More training</p>
              <h2
                id="course-others-title"
                className="mt-3 text-balance text-[28px] leading-tight sm:text-[36px]"
              >
                Not the right fit?
              </h2>
            </div>
            <Link href="/training" className="link-gold inline-flex min-h-11 items-center text-[13px]">
              Compare all classes
            </Link>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {others.map((other) => (
              <li key={other.id}>
                <Link
                  href={`/training/${other.slug}`}
                  className="card-surface group flex items-center justify-between gap-4 p-5 transition-colors hover:border-gold/45 sm:p-6"
                >
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-gold/80">
                      {other.format === "live" ? "Live class" : "Recorded course"} ·{" "}
                      {other.level}
                    </span>
                    <span className="mt-1.5 block font-serif text-[20px] leading-snug text-ivory">
                      {other.title}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
