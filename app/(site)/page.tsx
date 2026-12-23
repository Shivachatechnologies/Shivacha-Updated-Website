import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Bot, Check, Coins, CreditCard, KeyRound, Landmark, Layers, Phone, ShieldCheck } from "lucide-react";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { technologies } from "@/data/technologies";
import { industries } from "@/data/industries";
import { insights } from "@/data/insights";
import { siteConfig } from "@/data/siteConfig";
import { buildMetadata } from "@/lib/seo";
import { withSeo } from "@/lib/cms/seo";
import { Section, SectionHeader, LinkButton } from "@/components/ui/primitives";
import { Icon, industryIcon } from "@/components/ui/Icon";
import { FAQ } from "@/components/sections/FAQ";
import { generalFaqs } from "@/data/faqs";
import { CTABand } from "@/components/sections/CTABand";
import { Cover } from "@/components/graphics/Cover";
import { BookCallButton } from "@/components/leads/BookCall";

export const generateMetadata = () => withSeo(buildMetadata({
  title: "Shivacha Technologies — Web3, FinTech, Digital Asset, AI & Cloud Infrastructure",
  description:
    "Shivacha engineers the systems behind digital finance, Web3 and intelligent technology: white-label crypto exchanges, wallets, neobanks, crypto card infrastructure, tokenization and AI agent platforms, plus custom engineering and dedicated teams.",
  path: "/",
}));

const engagement = [
  { n: "01", title: "White-label platforms", text: "Start from a production-ready foundation and customise it to your brand, workflows and partners.", href: "/products" },
  { n: "02", title: "Custom engineering", text: "Platforms engineered around your business when no foundation fits. You own the code and infrastructure.", href: "/services" },
  { n: "03", title: "Dedicated teams", text: "Senior engineers who work inside your roadmap, tools and time zone.", href: "/dedicated-teams" },
  { n: "04", title: "Enterprise deployment", text: "Multi-region, compliance-aware deployment and operations for systems that cannot go down.", href: "/capabilities/cloud" },
];

const principles = [
  { icon: Layers, title: "One engineering organisation", text: "Web3, digital asset, FinTech, AI and cloud engineers on one team — no hand-offs between vendors." },
  { icon: ShieldCheck, title: "Security from day one", text: "Threat modelling, least-privilege access and audit-ready engineering on every engagement." },
  { icon: KeyRound, title: "Your IP, your cloud", text: "Code and infrastructure live in your accounts. No lock-in to us." },
];

export default function HomePage() {
  const latest = [...insights].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const offices = siteConfig.offices.map((o) => o.label.replace(", Texas", "")).join(" · ");

  return (
    <>
      {/* HERO — global enterprise editorial */}
      <section className="relative overflow-hidden bg-white pt-28 sm:pt-36 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute top-0 right-0 h-[420px] w-[720px] rounded-full bg-[#0195ff]/10 blur-[130px]" />
        <div className="container-x relative">
          <div className="grid gap-8 pb-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-end lg:gap-16 lg:pb-16">
            <div className="min-w-0">
              <p className="eyebrow mb-6">Global product engineering · FinTech · AI · Web3</p>
              <h1 className="text-[2.9rem] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-fg sm:text-[4.2rem] lg:text-[5.2rem] xl:text-[6rem]">
                We engineer the platforms behind <span className="text-brand-blue">modern finance.</span>
              </h1>
            </div>
            <div className="min-w-0 lg:pb-2">
              <p className="lede">
                Launch your own Neobank, Card, Exchange or AI platform — production-ready, customised to your brand, and delivered by one senior engineering organisation.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <LinkButton href="/book-a-meeting" track="cta:hero-book-meeting">Book a Meeting</LinkButton>
                <LinkButton href="/products" variant="secondary" track="cta:hero-platforms">Explore Platforms</LinkButton>
              </div>
              <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-2 font-semibold text-fg"><Phone className="size-4 text-brand-blue" aria-hidden /> Talk to our team</span>
                {siteConfig.offices.slice(0, 2).map((o) => (
                  <a key={o.city} href={o.phoneHref} data-track={`phone:hero-${o.countryCode.toLowerCase()}`} className="hover:text-fg">
                    {o.label.replace(", Texas", "")}: <span className="font-semibold text-fg">{o.phone}</span>
                  </a>
                ))}
              </p>
            </div>
          </div>
          <figure className="relative overflow-hidden rounded-t-[28px] sm:rounded-[28px]">
            <Image src="/photos/team-meeting.webp" alt="Shivacha engineers planning a platform launch with a client team" width={1600} height={900} priority sizes="100vw" className="aspect-[16/10] w-full object-cover sm:aspect-[21/9]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#04101f]/70 via-transparent to-transparent" />
            <figcaption className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-3 sm:right-6 sm:bottom-6 sm:left-6">
              <span className="max-w-md text-lg leading-snug font-semibold text-white sm:text-2xl">Neobank · Branded Cards · Enterprise AI · Stablecoin · RWA Tokenization</span>
              <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur">{offices}</span>
            </figcaption>
          </figure>
          <dl className="grid grid-cols-1 gap-y-4 border-b border-line py-7 sm:grid-cols-3 sm:gap-x-8">
            <div><dt className="label-tech">Divisions</dt><dd className="mt-1.5 text-[15px] font-medium text-fg">Web3 · FinTech · Digital Assets · AI · Cloud</dd></div>
            <div><dt className="label-tech">Engagement</dt><dd className="mt-1.5 text-[15px] font-medium text-fg">White-label · Custom · Dedicated teams</dd></div>
            <div><dt className="label-tech">Delivery</dt><dd className="mt-1.5 text-[15px] font-medium text-fg">Your IP, your cloud, your roadmap</dd></div>
          </dl>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="border-y border-line bg-white/[0.015]" data-tone="plain" aria-label="Shivacha at a glance">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4">
          {[
            [`${products.length}+`, "White-label products", "/products"],
            [`${services.length}+`, "Engineering services", "/services"],
            [`${technologies.length}+`, "Technologies", "/technologies"],
            [`${industries.length}`, "Industries served", "/industries"],
          ].map(([v, l, h], i) => (
            <Link key={String(l)} href={String(h)} className={`group px-2 py-8 text-center sm:py-10 ${i > 0 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""}`}>
              <span className="block bg-gradient-to-r from-[#0195ff] to-[#14c8b0] bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">{v}</span>
              <span className="mt-2 block text-[13px] font-medium tracking-wide text-muted transition-colors group-hover:text-fg">{l}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FLAGSHIP PRODUCTS */}
      <section className="bg-[#f6f8fb] py-16 sm:py-24" data-tone="plain">
        <div className="container-x">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-3">Flagship platforms</p>
              <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">Ready to launch under your brand.</h2>
            </div>
            <Link href="/products" className="text-sm font-semibold text-brand-blue hover:text-fg">All {products.length} products →</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { slug: "neobank", photo: "/photos/card-payment.webp", alt: "Customer paying with a branded bank card",  title: "Neobank + Card", text: "Accounts, branded cards, payments and a full operations console.", color: "#14c8b0", icon: CreditCard, points: ["Branded Visa / Mastercard cards", "Accounts & payments", "Operations console"] },
              { slug: "ai-agent-platform", photo: "/photos/developers.webp", alt: "Engineers building enterprise AI software",  title: "Enterprise AI Solution", text: "AI employees that do real work, with human approval on every action.", color: "#8b93ff", icon: Bot, points: ["AI employees, named & accountable", "Human approval on actions", "Full audit trail"] },
              { slug: "stablecoin-payment", photo: "/photos/card-terminal.webp", alt: "Card payment at a retail terminal",  title: "Stablecoin Platform", text: "Stablecoin accounts, payments and settlement for your business.", color: "#22d3ee", icon: Coins, points: ["Stablecoin accounts", "Payments & settlement", "Treasury controls"] },
              { slug: "rwa-platform", photo: "/photos/trading-desk.webp", alt: "Trader monitoring tokenized asset markets",  title: "RWA Tokenization", text: "Tokenize real-world assets with compliance-aware infrastructure.", color: "#f5a524", icon: Landmark, points: ["Asset issuance", "Compliance-aware flows", "Investor management"] },
            ].map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} data-track={`cta:hero-product-${p.slug}`} className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white p-6 shadow-[0_18px_50px_-30px_rgb(11_20_36/0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-line-strong  hover:shadow-[0_24px_60px_-24px_rgb(1_149_255/0.35)]">
                <span className="relative -mx-6 -mt-6 mb-6 block h-44 overflow-hidden">
                  <Image src={p.photo} alt={p.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-1" style={{ background: `linear-gradient(90deg, ${p.color}, transparent)` }} />
                </span>
                <span className="flex size-12 items-center justify-center rounded-2xl" style={{ background: `${p.color}1f`, color: p.color }}>
                  <p.icon className="size-6" strokeWidth={1.7} aria-hidden />
                </span>
                <span className="mt-5 flex items-center justify-between gap-2 text-[19px] font-semibold tracking-tight text-fg">
                  {p.title}
                  <ArrowUpRight className="size-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-blue" aria-hidden />
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">{p.text}</span>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-[13.5px] text-muted">
                      <Check className="mt-0.5 size-4 shrink-0" style={{ color: p.color }} aria-hidden /> {pt}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 text-sm font-semibold text-brand-blue">Explore platform →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES — enterprise index */}
      <section className="bg-white py-16 sm:py-24" data-tone="plain">
        <div className="container-x">
          <div className="mb-10 grid gap-4 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow mb-3">What we do</p>
              <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-5xl">Five divisions. One accountable team.</h2>
            </div>
            <p className="lede lg:justify-self-end lg:text-right">No hand-offs between vendors. Strategy, engineering, security and operations stay under one roof.</p>
          </div>
          <ol className="border-t border-line">
            {[
              ["01", "FinTech", "Neobanks, branded cards, payments, ledgers and reconciliation.", "/capabilities/fintech"],
              ["02", "Enterprise AI", "AI employees that do real work, with human approval and a full audit trail.", "/capabilities/ai"],
              ["03", "Web3 & Digital Assets", "Exchanges, wallets, stablecoin platforms and RWA tokenization.", "/capabilities/web3"],
              ["04", "Cloud & Security", "Multi-region deployment, least-privilege access and audit-ready operations.", "/capabilities/cloud"],
              ["05", "Product Engineering", "Custom platforms and dedicated senior teams inside your roadmap.", "/services"],
            ].map(([n, t, d, h]) => (
              <li key={n} className="border-b border-line">
                <Link href={h} className="group grid items-center gap-2 py-6 sm:grid-cols-[64px_1fr_1.2fr_40px] sm:gap-6 sm:py-7">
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

      {/* GLOBAL DELIVERY */}
      <section data-theme="dark" className="relative overflow-hidden bg-[#04101f] text-fg">
        <Image src="/photos/skyline-night.webp" alt="" aria-hidden width={1600} height={900} sizes="100vw" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#04101f] via-[#04101f]/80 to-transparent" />
        <div className="container-x relative py-16 sm:py-24">
          <p className="eyebrow mb-4">Global delivery</p>
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Built in Gurgaon. Delivered to the world.</h2>
          <p className="lede mt-5 max-w-2xl">Offices in {offices}, with delivery across North America, Europe, the Middle East, Africa and Asia-Pacific time zones.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <LinkButton href="/book-a-meeting" track="cta:global-book">Book a Meeting</LinkButton>
            <LinkButton href="/company" variant="secondary" track="cta:global-company">About Shivacha</LinkButton>
          </div>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {siteConfig.offices.slice(0, 2).map((o) => (
              <a key={o.city} href={o.phoneHref} className="hover:text-fg">{o.label.replace(", Texas", "")}: <span className="font-semibold text-fg">{o.phone}</span></a>
            ))}
          </p>
        </div>
      </section>

      {/* WHY */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow mb-4">Why Shivacha</p>
            <h2 className="h-section text-fg">Built by engineers who have to run what they ship.</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {principles.map((p) => (
                <li key={p.title} className="flex gap-4 py-5">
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
              <Image src="/photos/developers-review.webp" alt="Shivacha engineers reviewing a production system together" width={1200} height={800} sizes="(max-width: 1024px) 100vw, 600px" className="aspect-[3/2] w-full object-cover" loading="lazy" />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-[#050c18]/55 px-3.5 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur">
                Senior engineers, one team
              </figcaption>
            </figure>
            <ul className="mt-4 grid grid-cols-2 border-t border-line sm:grid-cols-4">
              {[
                [`${services.length}+`, "services", "/services"],
                [products.length, "products", "/products"],
                [`${technologies.length}+`, "technologies", "/technologies"],
                [industries.length, "industries", "/industries"],
              ].map(([v, l, h]) => (
                <li key={String(l)}>
                  <Link href={String(h)} className="flex flex-col px-1 py-4 transition-colors hover:text-brand-blue">
                    <span className="text-2xl font-medium tracking-tight text-fg">{v}</span>
                    <span className="text-xs text-muted">{l}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ENGAGEMENT */}
      <Section>
        <SectionHeader eyebrow="Engagement models" title="Four ways to work with Shivacha." />
        <ol className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {engagement.map((w) => (
            <li key={w.n} className="border-b border-line lg:border-b-0">
              <Link href={w.href} className="group flex h-full flex-col py-6 sm:pr-6 lg:pr-8">
                <span className="font-mono text-[12px] text-brand-blue">{w.n}</span>
                <span className="mt-3 flex items-start justify-between gap-3 text-xl font-medium tracking-[-0.02em] text-fg">
                  {w.title}
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-dim transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" aria-hidden />
                </span>
                <span className="mt-2 text-[14.5px] leading-relaxed text-muted">{w.text}</span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <LinkButton href="/start-a-project" track="cta:engagement-discuss">
            Discuss Your Product
          </LinkButton>
          <BookCallButton label="Talk to a Solution Architect" variant="secondary" source="engagement" />
        </div>
      </Section>

      {/* INDUSTRIES */}
      <Section>
        <SectionHeader eyebrow="Industries" title="Built for regulated, high-stakes industries." action={{ label: "All industries", href: "/industries" }} />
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

      {/* INSIGHTS */}
      <Section>
        <SectionHeader eyebrow="Insights" title="Notes from our engineers." action={{ label: "All insights", href: "/insights" }} />
        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          {latest.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} className="group flex flex-col">
              <Cover kind={a.category} />
              <span className="mt-4 font-mono text-[11.5px] text-dim">
                {new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · {a.readingTime}
              </span>
              <h3 className="mt-2 text-lg leading-snug font-medium tracking-[-0.01em] text-fg group-hover:text-brand-blue">{a.title}</h3>
            </Link>
          ))}
        </div>
      </Section>

      <FAQ items={generalFaqs} title="Questions about Shivacha" eyebrow="Company FAQ" />
      <CTABand />
    </>
  );
}
