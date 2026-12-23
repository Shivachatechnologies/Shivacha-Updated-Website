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
 * Full lockup: mark + "SHIVACHA / TECHNOLOGIES" as one true-vector SVG
 * (public/brand/shivacha-logo*.svg, text converted to outlines), so it stays
 * razor sharp at any size. Replaces the old lockup traced from a 343px PNG,
 * whose "Simplifying Tech Solutions" tagline rendered blurry.
 * Light theme gets black text, dark subtrees (footer) get white text.
 */
export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className={cn("flex items-center", className)}>
      {(["dark", "light"] as const).map((t) => (
        <Image
          key={t}
          src={t === "dark" ? "/brand/shivacha-logo.svg" : "/brand/shivacha-logo-dark.svg"}
          alt="Shivacha Technologies"
          width={lg ? 292 : 219}
          height={lg ? 48 : 36}
          unoptimized
          priority={!lg}
          className={cn(lg ? "h-11 w-auto sm:h-12" : "h-8 w-auto sm:h-9", t === "dark" ? "light:hidden" : "hidden light:block")}
        />
      ))}
    </span>
  );
}
