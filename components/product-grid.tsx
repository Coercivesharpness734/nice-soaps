"use client";

import { useCart } from "@/components/cart-context";
import { SoapArt } from "@/components/soap-art";
import { Plus } from "@/components/icons";
import { formatPrice } from "@/lib/brand";
import type { Product } from "@/lib/products";

function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  return (
    <article className="group flex flex-col">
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
        <p className="mt-0.5 text-[11.5px] leading-snug text-body/60">{product.note}</p>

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
  );
}

export function ProductGrid({
  items,
  layout = "full",
}: {
  items: readonly Product[];
  layout?: "full" | "pair";
}) {
  const gridClass =
    layout === "pair"
      ? "grid-cols-2 gap-x-3.5 gap-y-9 sm:gap-x-5 lg:max-w-3xl lg:gap-x-6"
      : "grid-cols-2 gap-x-3.5 gap-y-9 sm:gap-x-5 md:grid-cols-3 lg:gap-x-6";

  return (
    <div className={`grid ${gridClass}`}>
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
