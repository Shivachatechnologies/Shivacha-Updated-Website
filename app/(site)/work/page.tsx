import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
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

/** Ready product behind each sample case study (sample = fictional company). */
const SAMPLE_PRODUCTS: Record<string, { name: string; href: string }> = {
  "sample-northpeak-neobank-card": { name: "Neobank + Card", href: "/products/neobank" },
  "sample-meridian-enterprise-ai": { name: "Enterprise AI Solution", href: "/products/ai-agent-platform" },
  "sample-harborpay-stablecoin": { name: "Stablecoin Platform", href: "/products/stablecoin-payment" },
  "sample-atlas-rwa-tokenization": { name: "RWA Tokenization", href: "/products/rwa-platform" },
  "sample-blueorbit-exchange": { name: "Crypto Exchange", href: "/products/crypto-exchange" },
};

export default async function WorkPage() {
  const caseStudies = await allCaseStudies();
  const samples = caseStudies.filter((c) => c.kind === "sample-case-study");
  return (
    <>
      <PageHero crumbs={[{ name: "Work", href: "/work" }]} eyebrow={<span className="eyebrow">Work</span>} title="How we approach complex systems." lede="Engineering write-ups from our divisions. Sample case studies use fictional company names and show how our ready products would be deployed; reference architectures describe our approach to a class of system; client case studies are published only with verified client approval." />
      {/* Demo proof band: every sample maps to a ready product you can see live.
          SAMPLE label stays on every row — no client names, logos or results. */}
      <Section className="pt-0">
        <div className="overflow-hidden rounded-[28px] bg-[#04101f] text-white" data-theme="dark">
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">See the ready product</p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Each sample is a deployment of a product you can demo.</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/70">
                Sample case studies use fictional companies — we do not publish invented clients, logos, metrics or results. What is real is the platform behind each sample, and a live demo walks through it end to end.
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
            </div>
            <ul className="divide-y divide-white/10 self-start overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04]">
              {samples.map((c) => {
                const product = SAMPLE_PRODUCTS[c.slug];
                return (
                  <li key={c.slug} className="flex flex-wrap items-center gap-x-4 gap-y-2 p-5">
                    <span className="shrink-0 rounded-full bg-[#0195ff] px-2.5 py-1 text-[10.5px] font-bold tracking-[0.08em] text-white uppercase">Sample</span>
                    <Link href={`/work/${c.slug}`} className="min-w-0 flex-1 text-[15.5px] leading-snug font-semibold tracking-tight hover:text-[#66bfff]">
                      {c.title}
                    </Link>
                    {product && (
                      <Link href={product.href} className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-[#66bfff] hover:text-white">
                        {product.name} <ArrowUpRight className="size-4" aria-hidden />
                      </Link>
                    )}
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
