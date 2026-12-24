import Link from "next/link";
import { Check } from "lucide-react";
import { allCaseStudies } from "@/lib/cms/content";
import { buildMetadata } from "@/lib/seo";
import { withSeo } from "@/lib/cms/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { LinkButton, Section } from "@/components/ui/primitives";
import { WorkListing } from "@/components/sections/WorkListing";

export const generateMetadata = () => withSeo(buildMetadata({
  title: "Work: Reference Architectures & Case Studies",
  description: "How Shivacha approaches complex systems — reference architectures for AI assistants and agents, SaaS, neobanks, hybrid payments, tokenization, custody and cloud platforms.",
  path: "/work",
}));


export default async function WorkPage() {
  const caseStudies = await allCaseStudies();
  const featured = caseStudies.filter((c) => c.image).slice(0, 10);
  return (
    <>
      <PageHero crumbs={[{ name: "Work", href: "/work" }]} eyebrow={<span className="eyebrow">Work</span>} title="How we approach complex systems." lede="Engineering write-ups from our divisions. Named studies below are conceptual reference architectures with illustrative company names — they show how Shivacha designs each class of system, with no client results claimed. Verified client case studies are published only with client approval." />
      {/* Conceptual reference architectures — label stays on every row, no client results claimed. */}
      <Section className="pt-0">
        <div className="overflow-hidden rounded-[28px] bg-[#04101f] text-white" data-theme="dark">
          <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
            <div>
              <p className="eyebrow mb-3">Reference architectures</p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Ten conceptual architectures, designed in detail.</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/70">
                These studies use illustrative company names and describe reference architectures — we do not publish invented clients, logos, metrics or results. What is real is the engineering approach in each design, and a live demo walks through the platform behind it.
              </p>
              <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {["Ready platform walkthrough", "Admin & operations console", "Architecture & partner route", "Launch scope & timeline"].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[14px] text-white/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#0195ff]" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton href="/request-demo" track="cta:work-demo">Request a live demo</LinkButton>
                <LinkButton href="/trust" variant="secondary" track="cta:work-trust">Trust Center</LinkButton>
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-white/70">
                Planning a neobank launch? The platform behind the digital-banking architecture is our{" "}
                <Link href="/products/neobank" className="font-semibold text-[#66bfff] hover:text-white">
                  white label neobank card platform
                </Link>{" "}
                — see launch steps, cost guidance and card controls there.
              </p>
            </div>
            <ul className="divide-y divide-white/10 self-start overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04]">
              {featured.map((c) => {
                return (
                  <li key={c.slug} className="flex flex-wrap items-center gap-x-4 gap-y-2 p-5">
                    <span className="shrink-0 rounded-full bg-[#0195ff] px-2.5 py-1 text-[10.5px] font-bold tracking-[0.08em] text-white uppercase">Conceptual</span>
                    <Link href={`/work/${c.slug}`} className="min-w-0 flex-1 text-[15.5px] leading-snug font-semibold tracking-tight hover:text-[#66bfff]">
                      {c.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Section>
      <Section className="pt-0">
        <WorkListing items={caseStudies} />
      </Section>
      <CTABand />
    </>
  );
}
