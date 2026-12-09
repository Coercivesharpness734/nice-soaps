import Link from "next/link";
import { Gem } from "@/components/icons";
import { brand } from "@/lib/brand";

export function BrandLockup({
  className = "",
  showTagline = true,
}: {
  className?: string;
  showTagline?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${brand.name} home`}
      className={`group inline-flex items-center gap-2.5 sm:gap-3 ${className}`}
    >
      <Gem className="h-7 w-7 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-0.5 sm:h-8 sm:w-8" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-serif text-[16px] uppercase leading-none tracking-[0.24em] text-ivory sm:text-[19px] sm:tracking-[0.3em]">
          Onyx <span className="text-gold">&amp;</span> Gold
        </span>
        {showTagline && (
          <span className="mt-[7px] text-[7px] uppercase leading-none tracking-[0.28em] text-body/60 sm:text-[8px]">
            Pure · Handmade · Golden
          </span>
        )}
      </span>
    </Link>
  );
}
