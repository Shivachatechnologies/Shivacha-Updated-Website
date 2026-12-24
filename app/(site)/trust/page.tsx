import Link from "next/link";
import { ShieldCheck, Lock, FileCheck2, Scale, Eye, ServerCog, KeyRound, Bug, ArrowRight, Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { withSeo } from "@/lib/cms/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/primitives";

export const generateMetadata = () =>
  withSeo(
    buildMetadata({
      title: "Trust Center — Security, Privacy & Delivery Standards",
      description:
        "How Shivacha protects client data and delivers enterprise software for EU and US clients: security practices, data protection designed around GDPR principles, transparent process and honest certification status.",
      path: "/trust",
    }),
  );

const pillars = [
  {
    icon: ShieldCheck,
    title: "Security by default",
    body: "Threat modelling, least-privilege access, secrets management, dependency scanning, encryption in transit and code review are standard practice on client work — not paid extras.",
    points: ["MFA and least-privilege access", "Secrets never stored in code", "Dependency and vulnerability scanning", "Reviewed, typed, tested code"],
  },
  {
    icon: Scale,
    title: "Privacy for EU & US clients",
    body: "We design client systems around GDPR and UK GDPR principles, and respect US state privacy rights including CCPA/CPRA. We do not sell personal information.",
    points: ["Data minimisation by design", "DPA and SCCs available under contract", "Data-residency options in your cloud", "Access, correction and deletion rights"],
  },
  {
    icon: FileCheck2,
    title: "A process you can audit",
    body: "NDA first, then written scope, architecture and security review, milestone delivery on staging, your acceptance testing, and documented handover. No black boxes.",
    points: ["NDA before discovery", "Written scope and milestones", "Staging you can inspect anytime", "IP and documentation handover"],
  },
];

const standards = [
  {
    icon: KeyRound,
    title: "Identity & access",
    body: "Access is granted per project on a least-privilege basis, protected by multi-factor authentication, and revoked when work ends. Production access is limited to the people who need it.",
  },
  {
    icon: Lock,
    title: "Data protection",
    body: "Client data stays in environments agreed in the contract — including your own cloud account and region where required. Encryption in transit (TLS) is standard; encryption at rest is enabled where the platform supports it.",
  },
  {
    icon: ServerCog,
    title: "Secure delivery",
    body: "Automated builds, tests and security scans run in CI/CD. Dependencies are pinned and scanned, environments are separated, and releases are staged before production.",
  },
  {
    icon: Eye,
    title: "Transparency",
    body: "Sub-processors used on your project are disclosed on request. Security questionnaires from EU and US procurement teams are answered with evidence, not marketing claims.",
  },
  {
    icon: Bug,
    title: "Responsible disclosure",
    body: "Found a vulnerability in our website or services? Email info@shivacha.com with details. We acknowledge and investigate reports promptly and will not pursue good-faith researchers.",
  },
  {
    icon: ShieldCheck,
    title: "Incident handling",
    body: "If an incident affects client data, we notify the client contact named in the agreement without undue delay and cooperate with your investigation and regulatory obligations.",
  },
];

const steps = [
  ["01", "NDA & discovery", "Confidentiality agreement first. We map goals, users, data flows and regulatory constraints before quoting."],
  ["02", "Architecture & security review", "System design, data-residency, identity and integration decisions documented and reviewed with your team."],
  ["03", "Milestone delivery", "Work ships in agreed milestones to a staging environment you can inspect, with demos and written progress."],
  ["04", "Acceptance & hardening", "Your UAT, security testing, performance checks and fixes before anything reaches production."],
  ["05", "Launch & handover", "Production deployment, runbooks, documentation and full IP transfer as agreed in the contract."],
  ["06", "Operate & support", "Monitoring, updates and support levels defined in writing — response targets are contractual, not verbal."],
];

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Trust Center", href: "/trust" }]}
        eyebrow={<span className="eyebrow">Trust Center</span>}
        title="Security, privacy and process — stated plainly."
        lede="Enterprise clients in the EU and US should not have to guess how a technology partner handles their data. This page states what we do, what we sign, and — just as clearly — what we do not claim."
      >
        <Link href="/book-a-meeting" className="btn-primary">
          Talk to our team <ArrowRight className="size-4" aria-hidden />
        </Link>
        <Link href="/security" className="btn-secondary">
          Security policy
        </Link>
      </PageHero>

      <Section className="pt-0">
        <div className="grid gap-5 lg:grid-cols-3">
          {pillars.map((p) => (
            <article key={p.title} className="card p-7">
              <span className="icon-tile size-11">
                <p.icon className="size-5" strokeWidth={1.8} aria-hidden />
              </span>
              <h2 className="h-card mt-5 text-fg">{p.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.body}</p>
              <ul className="mt-5 space-y-2.5">
                {p.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-blue" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Standards"
          title="How we protect client work"
          lede="These practices apply to our own operations and to the systems we build. Project-specific controls are agreed in the statement of work."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {standards.map((s) => (
            <article key={s.title} className="card p-6">
              <span className="icon-tile size-10">
                <s.icon className="size-5" strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="mt-4 font-semibold text-fg">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Delivery process"
          title="From first call to production"
          lede="The same governed process whether the project is a neobank platform, an enterprise AI system or a tokenization product."
        />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([n, title, body]) => (
            <li key={n} className="card p-6">
              <p className="text-sm font-semibold text-brand-blue">{n}</p>
              <h3 className="mt-2 font-semibold text-fg">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="muted">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">Honest status</p>
            <h2 className="h-section text-fg">What we do not claim</h2>
            <p className="lede mt-4">
              Shivacha does not currently hold ISO 27001, SOC 2 or PCI DSS certification, and we will not display badges we have not earned. When a certification is obtained, it will be listed here with
              verification details. For regulated workloads we build to the control requirements of your framework and support your auditors and assessors with architecture and evidence.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Shivacha is a technology company. Banking, payment, custody and other regulated activities are performed by clients or their licensed partners — we build the platform, we do not hold the
              licence.
            </p>
          </div>
          <div className="card p-7">
            <h3 className="font-semibold text-fg">Documents available under NDA</h3>
            <ul className="mt-4 space-y-3">
              {[
                "Data Processing Agreement (DPA) and Standard Contractual Clauses",
                "Security questionnaire responses with supporting evidence",
                "Architecture and data-flow documentation for your project",
                "Sub-processor list for your engagement",
                "Business continuity and backup approach for your environment",
              ].map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm text-muted">
                  <FileCheck2 className="mt-0.5 size-4 shrink-0 text-brand-blue" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/privacy-policy" className="btn-secondary">
                Privacy policy
              </Link>
              <Link href="/contact" className="btn-primary">
                Request documents
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
