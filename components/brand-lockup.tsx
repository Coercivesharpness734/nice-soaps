import Link from "next/link";
import { NiceSoapsMark } from "@/components/brand-mark";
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
      className={`group inline-flex items-center gap-2 sm:gap-2.5 ${className}`}
    >
      <NiceSoapsMark className="h-9 w-9 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-0.5 sm:h-10 sm:w-10" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-serif text-[17px] uppercase leading-none tracking-[0.2em] text-gold sm:text-[20px] sm:tracking-[0.24em]">
          {brand.name}
        </span>
        {showTagline && (
          <span className="mt-[6px] whitespace-nowrap text-[6.5px] uppercase leading-none tracking-[0.26em] text-body/60 sm:text-[8px] sm:tracking-[0.3em]">
            {brand.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
