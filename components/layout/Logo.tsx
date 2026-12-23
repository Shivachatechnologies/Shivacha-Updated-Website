import Image from "next/image";
import { BRAND_BLUE, MARK_PATH, MARK_VIEWBOX } from "@/lib/brand/mark";
import { cn } from "@/lib/cn";

/** Official Shivacha mark (see public/brand). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={cn("size-8", className)} aria-hidden="true">
      <path fill={BRAND_BLUE} fillRule="evenodd" d={MARK_PATH} />
    </svg>
  );
}

/**
 * Full lockup at the original logo's exact proportions: same mark, same
 * SHIVACHA size/weight/position, only the old "Simplifying Tech Solutions"
 * tagline replaced with "ENTERPRISE TECHNOLOGIES" in the same place and
 * style. True-vector SVG (public/brand/shivacha-logo*.svg), sharp at any
 * size. Light theme gets black text, dark subtrees (footer) get white text.
 */
export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className={cn("flex items-center", className)}>
      {(["dark", "light"] as const).map((t) => (
        <Image
          key={t}
          src={t === "dark" ? "/brand/shivacha-logo.svg?v=3" : "/brand/shivacha-logo-dark.svg?v=3"}
          alt="Shivacha Technologies"
          width={lg ? 211 : 151}
          height={lg ? 56 : 40}
          unoptimized
          priority={!lg}
          className={cn(lg ? "h-12 w-auto sm:h-14" : "h-9 w-auto sm:h-10", t === "dark" ? "light:hidden" : "hidden light:block")}
        />
      ))}
    </span>
  );
}
