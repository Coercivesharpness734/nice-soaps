import { ProductGrid } from "@/components/product-grid";
import { products } from "@/lib/products";

export function BestSellers({
  eyebrow = "Best sellers",
  title = "The bars people come back for.",
}: {
  eyebrow?: string;
  title?: string;
} = {}) {
  return (
    <section id="shop" className="border-b border-line py-16 sm:py-24" aria-labelledby="shop-title">
      <div className="shell">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="shop-title" className="mt-3 text-[32px] leading-[1.02] sm:text-[46px]">
            {title}
          </h2>
        </div>

        <div className="mt-9">
          <ProductGrid items={products} />
        </div>
      </div>
    </section>
  );
}
