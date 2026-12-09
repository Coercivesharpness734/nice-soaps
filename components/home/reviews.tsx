import { Quote, Star } from "@/components/icons";
import { reviews } from "@/lib/products";

export function Reviews() {
  return (
    <section
      id="reviews"
      className="border-b border-line py-16 sm:py-24"
      aria-labelledby="reviews-title"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Reviews</p>
            <h2 id="reviews-title" className="mt-3 text-[32px] leading-[1.02] sm:text-[44px]">
              Read it. Then try one.
            </h2>
          </div>
          <p className="max-w-[32ch] text-[13.5px] leading-relaxed text-body/60">
            Notes from people who paid, used the bar, and came back.
          </p>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="card-surface relative flex flex-col p-5 sm:p-6"
            >
              <Quote
                aria-hidden
                className="absolute right-5 top-5 h-7 w-7 text-gold/10"
              />
              <div className="flex items-center justify-between gap-3">
                <span className="flex gap-0.5 text-gold" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3" />
                  ))}
                </span>
              </div>

              <blockquote className="mt-4 flex-1">
                <p className="font-serif text-[18px] leading-relaxed text-ivory/90 sm:text-[19px]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </blockquote>

              <figcaption className="mt-5 border-t border-line pt-4">
                <p className="text-[12.5px] text-ivory/85">
                  {review.name} <span className="text-body/60">· {review.city}</span>
                </p>
                <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-gold/80">
                  {review.product}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
