"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-context";
import { SoapArt } from "@/components/soap-art";
import { ArrowRight, Plus } from "@/components/icons";
import { formatPrice } from "@/lib/brand";
import { products } from "@/lib/products";

export function BestSellers({
  eyebrow = "Best sellers",
  title = "The bars people come back for.",
  showViewAll = true,
}: {
  eyebrow?: string;
  title?: string;
  showViewAll?: boolean;
} = {}) {
  const { add } = useCart();

  return (
    <section id="shop" className="border-b border-line py-16 sm:py-24" aria-labelledby="shop-title">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="shop-title" className="mt-3 text-[32px] leading-[1.02] sm:text-[46px]">
              {title}
            </h2>
          </div>
          {showViewAll && (
            <Link
              href="/shop"
              className="group inline-flex min-h-11 items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-gold transition-colors hover:text-gold-hover"
            >
              View all soaps
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>

        <div className="mt-9 grid grid-cols-2 gap-x-3.5 gap-y-9 sm:gap-x-5 md:grid-cols-3 lg:gap-x-6">
          {products.map((product) => (
            <article key={product.id} className="group flex flex-col">
              <div className="relative overflow-hidden border border-line bg-[#0f0f0f] transition-colors duration-300 group-hover:border-gold/40">
                <div className="aspect-square overflow-hidden">
                  <SoapArt
                    variant={product.art}
                    label={product.name}
                    className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                {product.badge && (
                  <span className="absolute left-3 top-3 border border-gold/35 bg-black/55 px-2.5 py-1 text-[8.5px] uppercase tracking-[0.16em] text-gold backdrop-blur-sm">
                    {product.badge}
                  </span>
                )}
                <span className="absolute right-3 top-3 text-[8.5px] uppercase tracking-[0.16em] text-body/60">
                  {product.collection.replace("-", " ")}
                </span>
              </div>

              <div className="mt-3.5 flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-[18px] leading-tight text-ivory sm:text-[20px]">
                    {product.name}
                  </h3>
                  <p className="shrink-0 pt-0.5 text-[12.5px] text-ivory/90 sm:text-[13.5px]">
                    {formatPrice(product.price)}
                  </p>
                </div>
                <p className="mt-1 text-[11.5px] leading-snug text-body/60 sm:text-[12.5px]">
                  {product.scent}
                </p>
                <p className="mt-0.5 text-[11.5px] leading-snug text-body/60">
                  {product.note}
                </p>

                <button
                  onClick={() =>
                    add({
                      key: `${product.id}-120`,
                      productId: product.id,
                      slug: product.slug,
                      name: product.name,
                      variantLabel: "120 g bar",
                      sku: product.number.toUpperCase().replace(/\s/g, "-"),
                      price: product.price,
                      art: product.art,
                    })
                  }
                  className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 border border-gold/40 text-[10.5px] uppercase tracking-[0.16em] text-gold transition-colors duration-200 hover:border-gold hover:bg-gold hover:text-ink"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to cart
                  <span className="sr-only">
                    : {product.name}, {formatPrice(product.price)}
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
