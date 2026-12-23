import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnrolForm } from "@/components/enrol-form";
import { PageHero } from "@/components/page-hero";
import { ArrowLeft, Whatsapp } from "@/components/icons";
import { brand, formatPrice, whatsappOrderUrl } from "@/lib/brand";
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
    title: `Enrol — ${course.title} | Nice Soaps Training`,
    description: `Request a place on ${course.title} with Nice Soaps. Send your details on WhatsApp and we'll confirm the next available date and payment details.`,
    alternates: { canonical: `/training/${course.slug}/enrol` },
    robots: { index: false, follow: true },
  };
}

const nextSteps = [
  {
    number: "01",
    title: "Send your request",
    copy: "The form opens WhatsApp with your details ready to send. You can add a preferred date or any questions first.",
  },
  {
    number: "02",
    title: "We confirm your place",
    copy: "We reply during business hours with the next available date, the class fee and payment details.",
  },
  {
    number: "03",
    title: "Before the class",
    copy: "We send the workshop address or online joining details, plus anything you need to bring.",
  },
];

export default async function EnrolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const courseHref = `/training/${course.slug}`;
  const formatLabel = course.format === "live" ? "Live class" : "Recorded course";

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Training", href: "/training" },
          { label: course.title, href: courseHref },
          { label: "Enrol" },
        ]}
      />

      <PageHero
        eyebrow="Enrol"
        title={
          <>
            Reserve your <span className="italic">place</span>.
          </>
        }
        description={`Send your details for ${course.title} and we'll confirm the next available date, payment details and everything you need for the class.`}
      >
        <a
          href={whatsappOrderUrl(`Hi Nice Soaps, I have a question about enrolling in "${course.title}".`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline w-full sm:w-auto"
        >
          <Whatsapp className="h-4 w-4" />
          Ask a question first
        </a>
      </PageHero>

      <section className="border-b border-line py-16 sm:py-24" aria-labelledby="enrol-form-title">
        <div className="shell grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">Enrolment request</p>
            <h2
              id="enrol-form-title"
              className="mt-3 max-w-[14ch] text-balance text-[32px] leading-[1.02] sm:text-[42px]"
            >
              Tell us about you.
            </h2>
            <p className="mt-4 max-w-[52ch] text-[14.5px] leading-relaxed text-body/70">
              Fill in the form and send it on WhatsApp. We&rsquo;ll reply during business hours (
              {brand.hours}) to confirm your place and arrange payment.
            </p>

            <div className="mt-8">
              <EnrolForm title={course.title} level={course.level} price={course.price} />
            </div>
          </div>

          <aside className="card-surface p-6 sm:p-8" aria-label="Your class">
            <p className="eyebrow">{formatLabel}</p>
            <h2 className="mt-3 font-serif text-[26px] leading-tight text-ivory">
              {course.title}
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-body/60">
              {course.level} · {course.duration}
            </p>

            <dl className="mt-6 space-y-3 border-t border-line pt-5 text-[13.5px] leading-snug">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-body/60">Class fee</dt>
                <dd className="font-serif text-[22px] leading-none text-ivory">
                  {formatPrice(course.price)}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-body/60">Where</dt>
                <dd className="text-right text-body/85">{course.where}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-body/60">Schedule</dt>
                <dd className="text-right text-body/85">{course.schedule}</dd>
              </div>
            </dl>

            <Link
              href={courseHref}
              className="link-gold mt-5 inline-flex min-h-11 items-center gap-2 text-[12.5px]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Read the full class details
            </Link>

            <div className="mt-6 border-t border-line pt-5">
              <p className="eyebrow">What happens next</p>
              <ol className="mt-4 space-y-4">
                {nextSteps.map((step) => (
                  <li key={step.number} className="flex items-start gap-4">
                    <span className="pt-0.5 text-[10px] tracking-[0.2em] text-gold/80">
                      {step.number}
                    </span>
                    <span>
                      <span className="block text-[13.5px] leading-snug text-ivory">
                        {step.title}
                      </span>
                      <span className="mt-1 block text-[12.5px] leading-relaxed text-body/60">
                        {step.copy}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
