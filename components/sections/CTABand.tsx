import { LinkButton } from "@/components/ui/primitives";
import { BookCallButton } from "@/components/leads/BookCall";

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
    <section className="py-16 sm:py-20">
      <div className="container-x">
        <div data-theme="dark" className="band-brand relative overflow-hidden rounded-[28px] px-6 py-14 text-fg sm:px-12 sm:py-16 lg:px-16">
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block" style={{ backgroundImage: "linear-gradient(rgb(255 255 255 / 0.07) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.07) 1px, transparent 1px)", backgroundSize: "32px 32px", maskImage: "linear-gradient(90deg, transparent, black 45%)", WebkitMaskImage: "linear-gradient(90deg, transparent, black 45%)" }} />
          <div aria-hidden className="pointer-events-none absolute -top-20 right-10 hidden size-64 rounded-full bg-white/15 blur-3xl lg:block" />
          <div className="relative max-w-2xl">
            <h2 className="h-section text-fg">{title}</h2>
            <p className="lede mt-4">{lede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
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
