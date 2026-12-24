import Link from "next/link";
import { products, hasLiveDemo, getProduct } from "@/data/products";
import { FEATURED_PLATFORMS, launchFor } from "@/data/launch";
import { productSeoFor } from "@/data/productSeo";
import { LaunchModel, PlatformCard } from "@/components/sections/Launch";
import { buildMetadata } from "@/lib/seo";
import { withSeo } from "@/lib/cms/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Section, SectionHeader, LinkButton } from "@/components/ui/primitives";
import { ProductMarketplace } from "@/components/sections/ProductMarketplace";
import { ProductPlatformArt } from "@/components/graphics/ProductPlatformArt";

export const generateMetadata = () => withSeo(buildMetadata({
  title: "White Label Platform Development Company — 50 Products",
  description: `${products.length} white-label enterprise platforms — Enterprise AI Solution, Neobank + Card, Branded Card, stablecoin, RWA tokenization, exchange, wallet and payment platforms. Demos on request.`,
  path: "/products",
}));

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Products", href: "/products" }]}
        eyebrow={<span className="eyebrow">White-label · Ready to launch · {products.length} platforms</span>}
        title="White-label platforms. Launch without starting from zero."
        lede="Production-ready foundations for digital assets, FinTech, Web3 and AI — deployed into your environment, customised to your brand and business model, and extended by a dedicated engineering team."
        aside={<ProductPlatformArt product={{ slug: "crypto-exchange", name: "White-Label Crypto Exchange", preview: "exchange", category: "Digital Assets", modules: ["Matching engine", "Wallets", "Liquidity", "Admin console"] }} />}
      >
        <LinkButton href="/request-demo" track="demo:products-index">
          Request Product Demo
        </LinkButton>
        <LinkButton href="#marketplace" variant="secondary">
          Browse all platforms
        </LinkButton>
      </PageHero>
      <Section id="featured">
        <SectionHeader eyebrow="Ready-to-launch platforms" title="Our most requested white-label platforms." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PLATFORMS.map((slug, i) => (
            <PlatformCard key={slug} product={getProduct(slug)!} launch={launchFor(slug)!} className={i === FEATURED_PLATFORMS.length - 1 && FEATURED_PLATFORMS.length % 2 === 1 ? "md:col-span-2 lg:col-span-1" : undefined} />
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-muted">
          Launching a digital bank? Start with our{" "}
          <Link href="/products/neobank" className="font-semibold text-brand-blue hover:text-fg">
            white label neobank card platform
          </Link>{" "}
          — accounts, virtual and physical cards, KYC/KYB and an operations console, typically implemented in 3–4 weeks
          with licensed-partner approval running separately.
        </p>
      </Section>
      <Section id="marketplace">
        <SectionHeader eyebrow="All platforms" title="Browse every product." />
        <ProductMarketplace items={products.map((p) => ({ slug: p.slug, name: productSeoFor(p.slug)?.h1 ?? launchFor(p.slug)?.seoTitle ?? p.name, division: p.division, category: p.category, tagline: p.tagline, live: hasLiveDemo(p), timeline: launchFor(p.slug)?.timeline, preview: p.preview, modules: p.modules.map((m) => m.title) }))} />
      </Section>
      <LaunchModel />
      <CTABand title="See a platform in action." lede="Get a tailored demo, an implementation timeline and a technical proposal for your launch." primary={{ label: "Request Product Demo", href: "/request-demo" }} />
    </>
  );
}
