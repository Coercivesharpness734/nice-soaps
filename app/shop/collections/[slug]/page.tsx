import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ChatOpenButton } from "@/components/chat-open-button";
import { ProductGrid } from "@/components/product-grid";
import { PageHero } from "@/components/page-hero";
import { ArrowRight, Check, Whatsapp } from "@/components/icons";
import { whatsappOrderUrl } from "@/lib/brand";
import {
  collectionPages,
  getCollectionPage,
  productsForCollection,
} from "@/lib/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return collectionPages.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionPage(slug);
  if (!collection) return {};

  return {
    title: `${collection.title} | Nice Soaps`,
    description: collection.description,
    alternates: { canonical: `/shop/collections/${collection.slug}` },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionPage(slug);
  if (!collection) notFound();

  const items = productsForCollection(collection.slug);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: collection.title },
        ]}
      />

      <PageHero
        eyebrow={collection.eyebrow}
        title={
          <>
            The <span className="italic">{collection.slug === "deep-clean" ? "Deep Clean" : "Glow"}</span>{" "}
            Collection.
          </>
        }
        description={collection.description}
      >
        <a
          href={whatsappOrderUrl(collection.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-gold w-full sm:w-auto"
        >
          <Whatsapp className="h-4 w-4" />
          Order this collection
        </a>
        <ChatOpenButton label="Ask in chat" className="btn btn-outline w-full sm:w-auto" />
      </PageHero>

      <section
        className="border-b border-line py-16 sm:py-24"
        aria-labelledby="collection-products-title"
      >
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[36rem]">
              <p className="eyebrow">In this collection</p>
              <h2
                id="collection-products-title"
                className="mt-3 text-balance text-[30px] leading-[1.02] sm:text-[40px]"
              >
                {collection.productsTitle}
              </h2>
            </div>
            <p className="max-w-[38ch] text-[13.5px] leading-relaxed text-body/65">
              {collection.productsNote}
            </p>
          </div>

          <div className="mt-10">
            <ProductGrid items={items} layout="pair" />
          </div>
        </div>
      </section>

      <section className="border-b border-line py-16 sm:py-24" aria-labelledby="collection-story-title">
        <div className="shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow">About the collection</p>
            <h2
              id="collection-story-title"
              className="mt-3 max-w-[14ch] text-balance text-[32px] leading-[1.02] sm:text-[44px]"
            >
              {collection.storyTitle}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-body/70">
              {collection.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
              <Link href="/shop" className="link-gold">
                Browse all soaps
              </Link>
              <Link href="/training" className="link-gold">
                Learn to make soap
              </Link>
            </div>
          </div>

          <div className="card-surface flex flex-col p-6 sm:p-8">
            <p className="eyebrow">{collection.notesTitle}</p>
            <ul className="mt-5 space-y-3.5 border-t border-line pt-5">
              {collection.notes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-3 text-[14px] leading-relaxed text-body/75"
                >
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-14 sm:py-20" aria-labelledby="collection-next-title">
        <div className="shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-[40ch]">
            <p className="eyebrow">The other collection</p>
            <h2 id="collection-next-title" className="mt-3 font-serif text-[28px] leading-tight sm:text-[34px]">
              {collection.other.title}
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-body/65">{collection.other.blurb}</p>
          </div>
          <Link
            href={`/shop/collections/${collection.other.slug}`}
            className="btn btn-outline w-full shrink-0 sm:w-auto"
          >
            View {collection.other.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
