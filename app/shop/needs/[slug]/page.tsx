import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ChatOpenButton } from "@/components/chat-open-button";
import { ProductGrid } from "@/components/product-grid";
import { PageHero } from "@/components/page-hero";
import { Check, Whatsapp } from "@/components/icons";
import { whatsappOrderUrl } from "@/lib/brand";
import { getNeedPage, needPages, productsForNeed } from "@/lib/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return needPages.map((need) => ({ slug: need.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const need = getNeedPage(slug);
  if (!need) return {};

  return {
    title: `${need.metaTitle} | Nice Soaps`,
    description: need.description,
    alternates: { canonical: `/shop/needs/${need.slug}` },
  };
}

export default async function NeedPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const need = getNeedPage(slug);
  if (!need) notFound();

  const items = productsForNeed(need.match);
  const otherNeeds = needPages.filter((item) => item.slug !== need.slug);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: need.label },
        ]}
      />

      <PageHero
        eyebrow={`Shop by need · ${need.label}`}
        title={need.title}
        description={need.description}
      >
        <a
          href={whatsappOrderUrl(need.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-gold w-full sm:w-auto"
        >
          <Whatsapp className="h-4 w-4" />
          Ask on WhatsApp
        </a>
        <ChatOpenButton label="Not sure? Ask in chat" className="btn btn-outline w-full sm:w-auto" />
      </PageHero>

      <section className="border-b border-line py-16 sm:py-24" aria-labelledby="need-products-title">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[36rem]">
              <p className="eyebrow">Recommended bars</p>
              <h2
                id="need-products-title"
                className="mt-3 text-balance text-[30px] leading-[1.02] sm:text-[40px]"
              >
                {need.productsTitle}
              </h2>
            </div>
            <p className="max-w-[40ch] text-[13.5px] leading-relaxed text-body/65">
              {need.productsNote}
            </p>
          </div>

          <div className="mt-10">
            <ProductGrid items={items} />
          </div>
        </div>
      </section>

      <section className="border-b border-line py-16 sm:py-24" aria-labelledby="need-advice-title">
        <div className="shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow">A little guidance</p>
            <h2
              id="need-advice-title"
              className="mt-3 max-w-[15ch] text-balance text-[32px] leading-[1.02] sm:text-[42px]"
            >
              {need.adviceTitle}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-body/70">
              {need.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 max-w-[52ch] text-[12.5px] leading-relaxed text-body/60">
              These notes are general guidance, not medical advice. If a bar irritates your skin,
              stop using it and speak to a pharmacist or doctor.
            </p>
          </div>

          <div className="card-surface flex flex-col p-6 sm:p-8">
            <p className="eyebrow">Keep in mind</p>
            <ul className="mt-5 space-y-3.5 border-t border-line pt-5">
              {need.tips.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-3 text-[14px] leading-relaxed text-body/75"
                >
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" />
                  {tip}
                </li>
              ))}
            </ul>
            <div className="mt-7 border-t border-line pt-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold/80">
                Other skin needs
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
                {otherNeeds.map((item) => (
                  <Link key={item.slug} href={`/shop/needs/${item.slug}`} className="link-gold">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
