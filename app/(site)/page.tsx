import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Bot, Check, Coins, CreditCard, KeyRound, Landmark, Layers, Phone, ShieldCheck } from "lucide-react";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { technologies } from "@/data/technologies";
import { industries } from "@/data/industries";
import { insights } from "@/data/insights";
import { caseStudies } from "@/data/caseStudies";
import { siteConfig } from "@/data/siteConfig";
import { buildMetadata } from "@/lib/seo";
import { withSeo } from "@/lib/cms/seo";
import { Section, SectionHeader, LinkButton } from "@/components/ui/primitives";
import { Icon, industryIcon } from "@/components/ui/Icon";
import { FAQ } from "@/components/sections/FAQ";
import { generalFaqs } from "@/data/faqs";
import { CTABand } from "@/components/sections/CTABand";
import { Cover } from "@/components/graphics/Cover";
import { LogoBadge } from "@/components/graphics/DivisionArt";
import { ProductPlatformArt } from "@/components/graphics/ProductPlatformArt";
import { BookCallButton } from "@/components/leads/BookCall";

export const generateMetadata = () => withSeo(buildMetadata({
  title: "Shivacha Technologies | Enterprise AI, FinTech & Blockchain",
  description:
    "Shivacha engineers enterprise AI systems, digital banking and card platforms, and blockchain infrastructure for banks, fintechs and global enterprises.",
  path: "/",
}));

const engagement = [
  { n: "01", title: "White-label platforms", text: "Accelerate with proven platform foundations, tailored to your brand, workflows and partner ecosystem.", href: "/products" },
  { n: "02", title: "Custom engineering", text: "Bespoke platforms engineered around your strategy, with full ownership of code and infrastructure.", href: "/services" },
  { n: "03", title: "Dedicated teams", text: "Senior engineering teams embedded in your roadmap, operating in your time zone.", href: "/dedicated-teams" },
  { n: "04", title: "Enterprise deployment", text: "Multi-region, compliance-aware deployment and operations for mission-critical systems.", href: "/capabilities/cloud" },
];

const principles = [
  { icon: Layers, title: "One engineering organisation", text: "Enterprise AI, FinTech, Blockchain and cloud specialists working as one integrated organisation." },
  { icon: ShieldCheck, title: "Security from day one", text: "Security architecture, least-privilege access and audit readiness built into every programme." },
  { icon: KeyRound, title: "Your IP, your cloud", text: "Your intellectual property, data and infrastructure remain under your control." },
];

export default function HomePage() {
  const latest = [...insights].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const featuredSample = caseStudies[1];
  const otherSamples = [caseStudies[0], caseStudies[2], caseStudies[3], caseStudies[4]];
  const offices = siteConfig.offices.map((o) => o.label.replace(", Texas", "")).join(" · ");

  return (
    <>
      {/* HERO — global enterprise editorial */}
      <section data-theme="dark" className="relative overflow-hidden bg-[#04101f] pt-[5.75rem] text-white sm:pt-24">
        <div aria-hidden className="pointer-events-none absolute top-0 right-0 h-[420px] w-[720px] rounded-full bg-[#0195ff]/25 blur-[130px]" />
        <div className="container-x relative">
          <div className="grid gap-5 pb-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-end lg:gap-10 lg:pb-8">
            <div className="min-w-0">
              <p className="eyebrow mb-4">Enterprise AI · FinTech · Blockchain — Enterprise Technology Company</p>
              <h1 className="text-[clamp(2.55rem,6.2vw,6rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-fg">
                Enterprise AI. FinTech. <span className="text-brand-blue">Blockchain.</span>
              </h1>
            </div>
            <div className="min-w-0 lg:pb-2">
              <p className="lede">
                We engineer enterprise AI systems, digital banking and card platforms, and blockchain infrastructure for tokenized assets — three divisions, one accountable organisation, built for enterprises and institutions operating at global scale.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <LinkButton href="/book-a-meeting" track="cta:hero-book-meeting">Book a Consultation</LinkButton>
                <LinkButton href="/products" variant="secondary" track="cta:hero-platforms">Explore Platforms</LinkButton>
              </div>
              <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-2 font-semibold text-fg"><Phone className="size-4 text-brand-blue" aria-hidden /> Speak with our team</span>
                {siteConfig.offices.slice(0, 2).map((o) => (
                  <a key={o.city} href={o.phoneHref} data-track={`phone:hero-${o.countryCode.toLowerCase()}`} className="hover:text-fg">
                    {o.label.replace(", Texas", "")}: <span className="font-semibold text-fg">{o.phone}</span>
                  </a>
                ))}
              </p>
              <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12.5px] font-medium text-white/60">
                <span>NDA-first conversations</span><span aria-hidden>·</span>
                <span>Your IP, your cloud</span><span aria-hidden>·</span>
                <span>Regulated programmes via licensed partners</span>
              </p>
            </div>
          </div>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line pb-0 sm:grid-cols-3" aria-label="What Shivacha does">
            {[
              ["Enterprise AI", "AI employees that execute sales, support and operations workflows, with human approval and a complete audit trail.", "/capabilities/ai"],
              ["FinTech", "Digital banks, branded Visa and Mastercard programmes, payments and ledgers for regulated markets.", "/capabilities/fintech"],
              ["Blockchain", "Stablecoin payments, RWA tokenization, wallets and digital-asset infrastructure.", "/capabilities/web3"],
            ].map(([t, d, h]) => (
              <Link key={t} href={h} className="group bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.08]">
                <span className="flex items-center justify-between text-xl font-semibold tracking-tight text-fg group-hover:text-brand-blue">{t}<ArrowUpRight className="size-5 text-muted group-hover:text-brand-blue" aria-hidden /></span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">{d}</span>
              </Link>
            ))}
          </div>
          <div className="h-4 sm:h-5" />
          <figure className="relative overflow-hidden rounded-t-[28px] sm:rounded-[28px]">
            <Image src="/photos/team-table.webp" alt="Engineering team planning a platform launch" width={1600} height={900} priority sizes="(max-width: 1600px) 100vw, 1600px" className="aspect-[16/10] w-full object-cover sm:aspect-[21/9]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#04101f]/70 via-transparent to-transparent" />
            <LogoBadge className="top-4 left-4" />
            <figcaption className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-3 sm:right-6 sm:bottom-6 sm:left-6">
              <span className="max-w-md text-lg leading-snug font-semibold text-white sm:text-2xl">Enterprise AI Solutions · Neobank & Branded Cards · Stablecoin & RWA Tokenization</span>
              <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur">{offices}</span>
            </figcaption>
          </figure>
          <dl className="grid grid-cols-1 gap-y-3 border-b border-line py-5 sm:py-6 sm:grid-cols-3 sm:gap-x-8">
            <div><dt className="label-tech">Divisions</dt><dd className="mt-1.5 text-[15px] font-medium text-fg">Enterprise AI · FinTech · Blockchain · Cloud</dd></div>
            <div><dt className="label-tech">Engagement</dt><dd className="mt-1.5 text-[15px] font-medium text-fg">Platforms · Engineering · Managed teams</dd></div>
            <div><dt className="label-tech">Delivery</dt><dd className="mt-1.5 text-[15px] font-medium text-fg">Your IP and cloud, under your control</dd></div>
          </dl>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="border-y border-line bg-white/[0.015]" data-tone="plain" aria-label="Shivacha at a glance">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4">
          {[
            [`${products.length}+`, "Platforms", "/products"],
            [`${services.length}+`, "Services", "/services"],
            [`${technologies.length}+`, "Technology practices", "/technologies"],
            [`${industries.length}`, "Industries", "/industries"],
          ].map(([v, l, h], i) => (
            <Link key={String(l)} href={String(h)} className={`group px-2 py-6 text-center sm:py-7 ${i > 0 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""}`}>
              <span className="block bg-gradient-to-r from-[#0195ff] to-[#005fa8] bg-clip-text text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-transparent">{v}</span>
              <span className="mt-2 block text-[13px] font-medium tracking-wide text-muted transition-colors group-hover:text-fg">{l}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* INSIGHTS */}
      <Section>
        <SectionHeader eyebrow="Research & perspectives" title="Perspectives on what comes next." action={{ label: "All insights", href: "/insights" }} />
        <div className="grid gap-6 md:grid-cols-3">
          {latest.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} className="group flex flex-col">
              <Cover kind={a.category} />
              <span className="mt-3 font-mono text-[11.5px] text-dim">
                {new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · {a.readingTime}
              </span>
              <h3 className="mt-2 text-lg leading-snug font-medium tracking-[-0.01em] text-fg group-hover:text-brand-blue">{a.title}</h3>
            </Link>
          ))}
        </div>
      </Section>

      {/* FLAGSHIP PRODUCTS */}
      <section className="bg-[#f6f8fb] py-8 sm:py-11 lg:py-12" data-tone="plain">
        <div className="container-x">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-3">What we build</p>
              <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">Four platforms. One enterprise partner.</h2>
            </div>
            <Link href="/products" className="text-sm font-semibold text-brand-blue hover:text-fg">All {products.length} products →</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { slug: "ai-agent-platform", division: "Enterprise AI", preview: "ai-agent" as const, modules: ["Sales agent", "Support agent", "Approvals", "Audit trail"], photo: "/photos/dev-team.webp", alt: "Engineering team building enterprise AI software",  title: "Enterprise AI Solution", text: "For enterprises deploying AI employees across sales, support and operations, with human approval on every critical action.", color: "#0073cc", icon: Bot, points: ["AI employees, named & accountable", "Human approval on actions", "Full audit trail"] },
              { slug: "neobank", division: "FinTech", preview: "banking" as const, modules: ["Accounts", "Branded cards", "Payments", "KYC"], photo: "/photos/mobile-banking.webp", alt: "Customer using a digital bank and branded card on mobile",  title: "Neobank + Card", text: "For banks and financial institutions launching a digital bank: accounts, branded cards and payments, governed from one operations console.", color: "#0195ff", icon: CreditCard, points: ["Branded Visa / Mastercard cards", "Accounts & payments", "Operations console"] },
              { slug: "stablecoin-payment", division: "Blockchain", preview: "payments" as const, modules: ["Stablecoin accounts", "Settlement", "Treasury", "Compliance"], photo: "/photos/phone-markets.webp", alt: "Global money movement from a phone",  title: "Stablecoin Platform", text: "For institutions and platforms moving value globally: stablecoin accounts, payments and settlement infrastructure.", color: "#33aaff", icon: Coins, points: ["Stablecoin accounts", "Payments & settlement", "Treasury controls"] },
              { slug: "rwa-platform", division: "Blockchain", preview: "tokenization" as const, modules: ["Asset issuance", "Investors", "Distributions", "Compliance"], photo: "/photos/real-estate.webp", alt: "Real-world asset being tokenized",  title: "RWA Tokenization", text: "For asset owners and institutions tokenizing real estate, funds and other real-world assets.", color: "#66bfff", icon: Landmark, points: ["Asset issuance", "Compliance-aware flows", "Investor management"] },
            ].map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} data-track={`cta:hero-product-${p.slug}`} className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white p-5 sm:p-6 shadow-[0_18px_50px_-30px_rgb(11_20_36/0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-line-strong  hover:shadow-[0_24px_60px_-24px_rgb(1_149_255/0.35)]">
                <ProductPlatformArt product={{ slug: p.slug, name: p.title, preview: p.preview, modules: p.modules }} className="-mx-5 -mt-5 mb-5 sm:-mx-6 sm:-mt-6 rounded-none border-0 shadow-none" compact />
                <span className="flex size-11 items-center justify-center rounded-2xl" style={{ background: `${p.color}1f`, color: p.color }}>
                  <p.icon className="size-6" strokeWidth={1.7} aria-hidden />
                </span>
                <span className="mt-4 text-[11px] font-bold tracking-[0.12em] uppercase" style={{ color: p.color }}>{p.division}</span>
                <span className="mt-1.5 flex items-center justify-between gap-2 text-[19px] font-semibold tracking-tight text-fg">
                  {p.title}
                  <ArrowUpRight className="size-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-blue" aria-hidden />
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">{p.text}</span>
                <ul className="mt-4 space-y-2 border-t border-line pt-4">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-[13.5px] text-muted">
                      <Check className="mt-0.5 size-4 shrink-0" style={{ color: p.color }} aria-hidden /> {pt}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 text-sm font-semibold text-brand-blue">Discover the platform →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES — enterprise index */}
      <section className="bg-white py-8 sm:py-11 lg:py-12" data-tone="plain">
        <div className="container-x">
          <div className="mb-6 grid gap-4 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow mb-3">What we do</p>
              <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-5xl">Capabilities that move organisations forward.</h2>
            </div>
            <p className="lede lg:justify-self-end lg:text-right">Strategy, engineering, security and operations — integrated under one accountable organisation.</p>
          </div>
          <ol className="border-t border-line">
            {[
              ["01", "Enterprise AI", "AI employees and enterprise AI systems with human governance, accountability and a complete audit trail.", "/capabilities/ai"],
              ["02", "FinTech", "Digital banking, card programmes, payments, ledgers and reconciliation at scale.", "/capabilities/fintech"],
              ["03", "Blockchain & Digital Assets", "Stablecoin infrastructure, RWA tokenization, wallets and digital asset exchanges.", "/capabilities/web3"],
              ["04", "Cloud & Security", "Resilient cloud architecture, security engineering and audit-ready operations.", "/capabilities/cloud"],
              ["05", "Product Engineering", "Bespoke platforms and senior engineering teams embedded in your organisation.", "/services"],
            ].map(([n, t, d, h]) => (
              <li key={n} className="border-b border-line">
                <Link href={h} className="group grid items-center gap-2 py-5 sm:grid-cols-[56px_1fr_1.2fr_36px] sm:gap-5 sm:py-6">
                  <span className="font-mono text-sm text-brand-blue">{n}</span>
                  <span className="text-2xl font-semibold tracking-tight text-fg transition-colors group-hover:text-brand-blue sm:text-3xl">{t}</span>
                  <span className="text-[15px] leading-relaxed text-muted">{d}</span>
                  <ArrowUpRight className="hidden size-6 text-dim transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-brand-blue sm:block" aria-hidden />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ARCHITECTURE — how an enterprise deployment fits together.
          Diagram only: no client, partner or certification is claimed. */}
      <section className="bg-white py-8 sm:py-11 lg:py-12" data-tone="plain" aria-label="Enterprise architecture">
        <div className="container-x">
          <div className="mb-6 grid gap-4 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow mb-3">Architecture</p>
              <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-5xl">Built to sit inside your estate.</h2>
            </div>
            <p className="lede lg:justify-self-end lg:text-right">Your channels and data stay yours. Shivacha supplies the platform core; regulated activity runs through your licence or a licensed partner.</p>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
            {[
              ["01 · Your channels", "Mobile & web apps, partner APIs, internal tools", "Your brand, your customers, your data residency."],
              ["02 · Shivacha platform core", "Accounts & ledgers · Cards · AI employees · Wallets & settlement", "Modular services with human approval and a complete audit trail."],
              ["03 · Regulated rails", "Your licence or a licensed issuing / banking partner", "KYC, compliance checks and settlement on approved infrastructure."],
            ].map(([t, d, n]) => (
              <li key={t} className="bg-white p-6">
                <p className="font-mono text-sm text-brand-blue">{t}</p>
                <p className="mt-3 text-lg leading-snug font-semibold tracking-tight text-fg">{d}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{n}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="font-semibold text-fg">Governance across every layer:</span>
            <span>Least-privilege access</span><span>Human approval on critical actions</span><span>Audit-ready logs</span>
            <Link href="/trust" className="font-semibold text-brand-blue hover:text-fg">Trust Center →</Link>
          </p>
        </div>
      </section>

      {/* PROOF — sample case studies on ready products, honestly labelled.
          No client names, logos, numbers or results: fictional companies only,
          each mapped to the ready product a live demo would walk through. */}
      <section className="bg-[#04101f] py-8 text-white sm:py-11 lg:py-12" data-theme="dark">
        <div className="container-x">
          <div className="mb-6 grid gap-4 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow mb-3">Proof you can inspect</p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Ready products. Sample deployments. Live demos.</h2>
            </div>
            <p className="lede lg:justify-self-end lg:text-right">
              Five clearly labelled <strong className="text-white">sample case studies</strong> — fictional companies, real platform architecture — show exactly how our ready products deploy. Client work is published only with verified client approval.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Featured sample */}
            <article className="overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#0195ff] px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-white uppercase">Sample case study</span>
                <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-white/80 uppercase">Fictional company</span>
                <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-white/80 uppercase">Ready product: Enterprise AI Solution</span>
              </div>
              <ProductPlatformArt product={{ slug: "ai-agent-platform", name: "Enterprise AI Solution", preview: "ai-agent", modules: ["Sales agent", "Support agent", "Approvals", "Audit trail"] }} className="mt-5" compact />
              <h3 className="mt-5 text-2xl leading-snug font-semibold tracking-tight">{featuredSample.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">{featuredSample.summary}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <LinkButton href={`/work/${featuredSample.slug}`} track="cta:proof-featured-sample">Read the sample</LinkButton>
                <LinkButton href="/request-demo" variant="secondary" track="cta:proof-featured-demo">See this product live</LinkButton>
              </div>
            </article>
            {/* Remaining samples + what a demo shows */}
            <div className="flex flex-col gap-4">
              <ul className="divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04]">
                {otherSamples.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/work/${c.slug}`} className="group flex items-start gap-4 p-4 transition-colors hover:bg-white/[0.05] sm:p-5">
                      <span className="mt-0.5 shrink-0 rounded-full bg-[#0195ff]/15 px-2.5 py-1 text-[10.5px] font-bold tracking-[0.08em] text-[#66bfff] uppercase">Sample</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[16.5px] leading-snug font-semibold tracking-tight group-hover:text-[#66bfff]">{c.title}</span>
                        <span className="mt-1.5 line-clamp-2 block text-[13.5px] leading-relaxed text-white/65">{c.summary}</span>
                      </span>
                      <ArrowUpRight className="mt-1 size-5 shrink-0 text-white/50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#66bfff]" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-5 sm:p-6">
                <p className="text-[11px] font-bold tracking-[0.1em] text-[#66bfff] uppercase">In a live demo, you inspect</p>
                <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {["The ready platform, end to end", "Admin & operations console", "Architecture & licensed-partner route", "Launch plan, scope & timeline"].map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-[14px] text-white/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-[#0195ff]" aria-hidden /> {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-3">
                  <LinkButton href="/request-demo" track="cta:proof-demo">Request a live demo</LinkButton>
                  <LinkButton href="/work" variant="secondary" track="cta:proof-work">All samples & architectures</LinkButton>
                  <LinkButton href="/trust" variant="secondary" track="cta:proof-trust">Trust Center</LinkButton>
                </div>
                <p className="mt-5 border-t border-white/10 pt-4 text-[13px] leading-relaxed text-white/60">
                  No invented clients, logos, metrics or results anywhere on this site. Sample data in product screens is labelled as such.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY PROCESS */}
      <section className="bg-white py-8 sm:py-11 lg:py-12" data-tone="plain">
        <div className="container-x">
          <div className="mb-6 max-w-3xl">
            <p className="eyebrow mb-3">How we deliver</p>
            <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-5xl">One accountable path, from first conversation to operations.</h2>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["01", "Discover", "We map the business outcome, constraints and regulatory context before any technology choice."],
              ["02", "Architect", "Reference architecture, security model and delivery plan — reviewed with your team, in writing."],
              ["03", "Build", "Senior engineers deliver in short cycles, with working software your team can test at every stage."],
              ["04", "Govern", "Human approval, least-privilege access and a complete audit trail on every critical action."],
              ["05", "Operate", "We run, monitor and improve the platform with you. Your IP and cloud stay yours."],
            ].map(([n, t, d]) => (
              <li key={n} className="bg-white p-5 sm:p-6">
                <span className="font-mono text-sm text-brand-blue">{n}</span>
                <span className="mt-3 block text-lg font-semibold tracking-tight text-fg">{t}</span>
                <span className="mt-2 block text-[14px] leading-relaxed text-muted">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* GLOBAL DELIVERY */}
      <section data-theme="dark" className="relative overflow-hidden bg-[#04101f] text-fg">
        <Image src="/photos/city-aerial.webp" alt="" aria-hidden width={1600} height={900} sizes="(max-width: 1600px) 100vw, 1600px" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#04101f] via-[#04101f]/80 to-transparent" />
        <div className="container-x relative py-8 sm:py-11 lg:py-12">
          <p className="eyebrow mb-3">Global delivery</p>
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Global reach. Local accountability.</h2>
          <p className="lede mt-4 max-w-2xl">With offices in {offices} and delivery across North America, Europe, the Middle East, Africa and Asia-Pacific, our teams work where our clients operate.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <LinkButton href="/book-a-meeting" track="cta:global-book">Start a Conversation</LinkButton>
            <LinkButton href="/company" variant="secondary" track="cta:global-company">Our Company</LinkButton>
          </div>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {siteConfig.offices.slice(0, 2).map((o) => (
              <a key={o.city} href={o.phoneHref} className="hover:text-fg">{o.label.replace(", Texas", "")}: <span className="font-semibold text-fg">{o.phone}</span></a>
            ))}
          </p>
        </div>
      </section>

      {/* WHY */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-10 lg:items-center">
          <div>
            <p className="eyebrow mb-3">Why Shivacha</p>
            <h2 className="h-section text-fg">Accountable for what we build. Responsible for how it runs.</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {principles.map((p) => (
                <li key={p.title} className="flex gap-4 py-4">
                  <span className="icon-tile">
                    <p.icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="block font-semibold text-fg">{p.title}</span>
                    <span className="mt-1 block text-[15px] text-muted">{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <figure className="relative overflow-hidden rounded-[28px] border border-line">
              <Image src="/photos/analytics-team.webp" alt="Engineers reviewing a production system together" width={1200} height={800} sizes="(max-width: 1024px) 100vw, 600px" className="aspect-[3/2] w-full object-cover" loading="lazy" />
              <LogoBadge />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-[#050c18]/55 px-3.5 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur">
                One organisation, end to end
              </figcaption>
            </figure>
            <ul className="mt-4 grid grid-cols-2 border-t border-line">
              {[
                ["Security & governance", "How we protect systems and data", "/security"],
                ["Reference architectures", "Designs you can inspect today", "/work"],
                ["Request a live demo", "Experience the platform in a guided session", "/request-demo"],
                ["Start a conversation", "Discuss architecture, scope and delivery", "/book-a-meeting"],
              ].map(([t, d, h]) => (
                <li key={String(h)} className="border-b border-line">
                  <Link href={String(h)} className="group flex h-full flex-col px-1 py-4">
                    <span className="text-[15px] font-semibold tracking-tight text-fg transition-colors group-hover:text-brand-blue">{t} →</span>
                    <span className="mt-1 text-[13px] text-muted">{d}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ENGAGEMENT */}
      <Section>
        <SectionHeader eyebrow="Engagement models" title="Engagement models for ambitious organisations." />
        <ol className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {engagement.map((w) => (
            <li key={w.n} className="border-b border-line lg:border-b-0">
              <Link href={w.href} className="group flex h-full flex-col py-5 sm:pr-6 lg:pr-8">
                <span className="font-mono text-[12px] text-brand-blue">{w.n}</span>
                <span className="mt-2.5 flex items-start justify-between gap-3 text-xl font-medium tracking-[-0.02em] text-fg">
                  {w.title}
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-dim transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" aria-hidden />
                </span>
                <span className="mt-2 text-[14.5px] leading-relaxed text-muted">{w.text}</span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="mt-7 flex flex-wrap gap-3">
          <LinkButton href="/start-a-project" track="cta:engagement-discuss">
            Start a Conversation
          </LinkButton>
          <BookCallButton label="Speak to an Architect" variant="secondary" source="engagement" />
        </div>
      </Section>

      {/* INDUSTRIES */}
      <Section>
        <SectionHeader eyebrow="Industries" title="Where trust, scale and regulation matter most." action={{ label: "All industries", href: "/industries" }} />
        <ul className="grid grid-cols-2 border-t border-l border-line sm:grid-cols-3 lg:grid-cols-5">
          {industries.slice(0, 10).map((i) => (
            <li key={i.slug} className="border-r border-b border-line">
              <Link href={`/industries/${i.slug}`} className="group flex h-full items-center gap-3 p-4 transition-colors hover:bg-ink-900 sm:p-5">
                <Icon name={industryIcon[i.slug] ?? "Building2"} className="size-5 shrink-0 text-muted transition-colors group-hover:text-fg" />
                <span className="text-[14.5px] font-medium text-fg">{i.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FAQ items={generalFaqs} title="Frequently asked questions" eyebrow="Company FAQ" />
      <CTABand />
    </>
  );
}
