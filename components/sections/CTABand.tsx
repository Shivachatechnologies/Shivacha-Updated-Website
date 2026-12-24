import Image from "next/image";
import { LinkButton } from "@/components/ui/primitives";
import { BookCallButton } from "@/components/leads/BookCall";
import { LogoBadge } from "@/components/graphics/DivisionArt";

export function CTABand({
  title = "Discuss your launch.",
  lede = "Tell us what you're launching. A solution architect will reply with an approach, an implementation timeline and next steps.",
  primary = { label: "Discuss Your Launch", href: "/start-a-project" },
  secondary,
}: {
  title?: string;
  lede?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="py-9 sm:py-11 lg:py-14">
      <div className="container-x">
        <div data-theme="dark" className="band-brand relative overflow-hidden rounded-[28px] px-5 py-10 text-fg sm:px-10 sm:py-12 lg:px-14">
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block">
            <Image src="/photos/city-aerial.webp" alt="" fill sizes="640px" className="object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#062a52] via-[#062a52]/35 to-transparent" />
            <LogoBadge className="top-4 right-4 left-auto" />
          </div>
          <div className="relative max-w-2xl">
            <h2 className="h-section text-fg">{title}</h2>
            <p className="lede mt-4">{lede}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton href={primary.href} track={`cta:${primary.label}`}>
                {primary.label}
              </LinkButton>
              {secondary ? (
                <LinkButton href={secondary.href} variant="secondary" track={`cta:${secondary.label}`}>
                  {secondary.label}
                </LinkButton>
              ) : (
                <BookCallButton label="Talk to a Solution Architect" variant="secondary" source="cta_band" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
