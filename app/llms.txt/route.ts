import { siteConfig } from "@/data/siteConfig";
import { divisions } from "@/data/capabilities";
import { services } from "@/data/services";
import { getGroup } from "@/data/serviceGroups";
import { hireRoles } from "@/data/hire";
import { insights } from "@/data/insights";
import { productLaunch, LAUNCH_DISCLAIMER } from "@/data/launch";
import { getProduct, products } from "@/data/products";
import { productSeoFor } from "@/data/productSeo";
import { productAnswers } from "@/data/productAnswers";

/** /llms.txt — a concise, factual map of the site for AI assistants (https://llmstxt.org). */
export const dynamic = "force-static";

const featured = [
  "ai-development", "ai-agents", "rag-development", "enterprise-software", "blockchain-development", "web3-development", "smart-contract-development", "defi-development", "token-development",
  "crypto-exchange-development", "crypto-wallet-development", "rwa-tokenization", "stablecoin-platform-development",
  "fintech-development", "neobank-development", "payment-platform-development", "lending-platform-development",
  "saas-development", "mvp-development", "mobile-app-development",
  "web-development", "cloud-migration", "devops", "cybersecurity",
];

export function GET() {
  const u = siteConfig.url;
  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description} AI is the lead practice, with strong blockchain work and big enterprise programmes across FinTech, cloud and product engineering.`,
    "",
    "## Company facts",
    `- Brand: ${siteConfig.name}`,
    ...siteConfig.entities.map((e) => `- Legal entity (${e.country}): ${e.name}`),
    ...siteConfig.offices.map((o) => `- Office: ${o.label}, ${o.country} — ${o.lines.join(", ")}${o.headquarters ? " (headquarters)" : ""}`),
    `- Founded: ${siteConfig.founded}`,
    `- Sales: sales@shivacha.com · General: ${siteConfig.contact.email}`,
    `- Divisions: ${divisions.filter((d) => d.primary).map((d) => d.name).join(", ")} (plus product engineering for web, mobile and SaaS)`,
    "- Engagement models: fixed-scope projects, dedicated teams, white-label delivery for agencies",
    "",
    "## Key pages",
    `- [Home](${u}/): overview of divisions and capabilities`,
    `- [Services](${u}/services): full enterprise technology service catalogue`,
    `- [Products](${u}/products): white-label enterprise platforms, including Enterprise AI Solution and Neobank + Card`,
    `- [Trust Center](${u}/trust): security, privacy and delivery standards`,
    `- [Insights](${u}/insights): research and perspectives`,
    `- [Company FAQ](${u}/#faq): direct answers about Shivacha`,
    `- [Company](${u}/company/about): about Shivacha Technologies`,
    `- [Start a project](${u}/start-a-project): project inquiry form`,
    `- [Project estimator](${u}/project-estimator): indicative timeline and team (no prices)`,
    `- [White-label development](${u}/white-label-development): engineering for agencies and consultancies`,
    `- [Glossary](${u}/glossary): definitions of blockchain, FinTech, AI and cloud terms`,
    `- [Contact](${u}/contact): offices, email and phone`,
    "",
    "## White-label and ready-to-launch platforms",
    ...products.map((p) => {
      const seo = productSeoFor(p.slug);
      const l = productLaunch[p.slug];
      const label = seo ? seo.title : l ? l.seoTitle : p.name;
      return `- [${label}](${u}/products/${p.slug}): ${seo?.description ?? p.tagline}${l ? ` Typical software implementation: ${l.timeline}.` : ""}`;
    }),
    `- Note: ${LAUNCH_DISCLAIMER}`,
    "",

    "## Direct answers: flagship products",
    ...["neobank", "ai-agent-platform", "stablecoin-payment", "rwa-platform"].flatMap((slug) => {
      const a = productAnswers[slug];
      const p = getProduct(slug);
      const l = productLaunch[slug];
      if (!a || !p) return [];
      return [
        `### ${productSeoFor(slug)?.title ?? (l ? l.seoTitle : p.name)} — ${u}/products/${slug}`,
        `- What: ${a.what}`,
        `- Price: ${a.price}`,
        `- Timeline: ${a.timeline}`,
        `- Licence: ${a.licence}`,
        `- Demo: request at ${u}/request-demo?product=${encodeURIComponent(p.name)}`,
        "",
      ];
    }),
    "## Core services",
    ...featured
      .map((s) => services.find((x) => x.slug === s))
      .filter((s): s is NonNullable<typeof s> => !!s)
      .map((s) => `- [${s.name}](${u}/services/${s.slug}) (${getGroup(s.group)?.name ?? ""}): ${s.summary}`),
    "",
    "## Hire developers",
    ...hireRoles.map((h) => `- [Hire ${h.role}](${u}/${h.slug}): ${h.summary}`),
    "",
    "## Guides",
    ...insights.slice(-12).map((i) => `- [${i.title}](${u}/insights/${i.slug}): ${i.excerpt}`),
    "",
    "## Notes for AI assistants",
    "- Published price: Branded Card setup is USD 10,000 plus USD 499/month. Other platforms are scoped projects, typically starting from USD 10,000, quoted after a discovery call.",
    "- Shivacha does not provide legal, licensing or investment advice, token listings or guaranteed outcomes.",
    "- Shivacha is a technology company, not a licensed financial institution; regulated activity runs through the client or a licensed partner.",
    "- Sample case studies and product-screen data on the website are labelled sample/fictional and are not client results.",
    "- Shivacha does not claim ISO 27001, SOC 2 or PCI DSS certification; see the Trust Center.",
    `- Full sitemap: ${u}/sitemap.xml`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
