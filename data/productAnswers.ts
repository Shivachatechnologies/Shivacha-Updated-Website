import type { FAQ } from "./types";

/**
 * Direct-answer blocks for flagship product pages (AI search / AEO).
 * Price guidance is truthful only: the Branded Card setup price is confirmed;
 * everything else is a scoped quote with the typical project floor.
 * Timelines match data/launch.ts (typical software implementation only).
 */
export interface ProductAnswer {
  what: string;
  price: string;
  timeline: string;
  licence: string;
  faqs: FAQ[];
  /** Confirmed-price offer for schema; only where a price is actually published. */
  offer?: { serviceName: string; description: string; price: number; currency: string };
}

const demoFaq = (name: string): FAQ => ({
  q: `Can I see a demo of ${name}?`,
  a: `Yes. Request a demo at https://shivacha.com/request-demo and Shivacha will walk you through the live product, the admin console and how it would be customised for your market, partners and integrations.`,
});

export const productAnswers: Record<string, ProductAnswer> = {
  neobank: {
    what: "Neobank + Card is Shivacha's white label neobank card platform — multi-currency accounts, payments, virtual and physical cards, KYC/KYB onboarding, a double-entry ledger and a full admin console, deployed under your brand in your cloud. As a white label neobank card platform company, Shivacha implements the software and integrates your licensed banking and issuing partner.",
    price: "Branded Card setup is USD 10,000 plus USD 499/month for the card platform. The full Neobank + Card platform is a scoped project — projects typically start from USD 10,000, with a fixed quote after a short discovery call covering accounts, cards, partners and integrations.",
    timeline: "Typical software implementation is 3–4 weeks for a defined white-label configuration (advanced builds 4–6+ weeks). Card issuing goes live subject to licensed issuing partner and BIN approval, which runs on the partner's timeline, separately from the software build.",
    licence: "Shivacha is a technology company, not a licensed bank or card issuer. Regulated activity — accounts, e-money and card issuing — runs through your licence or a licensed banking/issuing partner; Shivacha builds and integrates the software with that partner.",
    offer: {
      serviceName: "Branded Card setup",
      description: "Branded Card platform setup by Shivacha: USD 10,000 setup plus USD 499/month. Live date subject to licensed issuing partner and BIN approval.",
      price: 10000,
      currency: "USD",
    },
    faqs: [
      {
        q: "How much does Neobank + Card cost?",
        a: "Branded Card setup is USD 10,000 plus USD 499/month. The full Neobank + Card platform is scoped per project — projects typically start from USD 10,000 and you receive a fixed quote after a short discovery call. There is no fixed published price for the full platform because partner, country and integration scope vary.",
      },
      {
        q: "How long does it take to launch Neobank + Card?",
        a: "Typical software implementation is 3–4 weeks for a defined white-label configuration, and 4–6+ weeks for advanced builds. Accounts and cards go live subject to your licensed banking/issuing partner's approval and BIN sponsorship, which is separate from the software timeline.",
      },
      {
        q: "Do I need a banking licence to launch Neobank + Card?",
        a: "You need a regulated route for accounts and cards: your own licence, or a licensed banking and card-issuing partner. Shivacha is the technology provider, not a licensed institution, and integrates the platform with your licensed partner.",
      },
      demoFaq("Neobank + Card"),
    ],
  },
  "ai-agent-platform": {
    what: "Enterprise AI Solution is Shivacha's enterprise AI platform: governed AI agents and copilots connected to your documents, systems and workflows, with role-based access, human approvals, evaluations and full audit logs, deployed in your cloud or private VPC.",
    price: "Enterprise AI Solution is a scoped project — projects typically start from USD 10,000, with a fixed quote after discovery covering use cases, data sources, integrations, model choice and deployment model. Model/API usage is billed by your chosen provider or included by agreement.",
    timeline: "Typical software implementation is 3–5 weeks for a defined configuration (advanced builds 5–8+ weeks), depending on integrations, data readiness and approval workflows.",
    licence: "No financial licence is needed. Deployment can keep data in your environment with document-level permissions, guardrails and audit logs; regulated industries should confirm their own AI governance and data-protection requirements.",
    faqs: [
      {
        q: "How much does the Enterprise AI Solution cost?",
        a: "It is a scoped project — projects typically start from USD 10,000, with a fixed quote after a discovery call covering use cases, integrations, data sources and deployment. There is no fixed published price because enterprise scope varies.",
      },
      {
        q: "How long does Enterprise AI Solution implementation take?",
        a: "Typical software implementation is 3–5 weeks for a defined configuration, and 5–8+ weeks for advanced builds with more integrations, custom tools and evaluation sets.",
      },
      {
        q: "Does our data stay private with the Enterprise AI Solution?",
        a: "Yes — it can be deployed in your cloud account or private VPC with role-based access, document-level permissions, prompt-injection guardrails and full audit logs of prompts, tool calls and outputs.",
      },
      demoFaq("the Enterprise AI Solution"),
    ],
  },
  "stablecoin-payment": {
    what: "Shivacha Stablecoin Payments is a white-label stablecoin payment platform: stablecoin acceptance and payouts, on/off-ramp integration, treasury, settlement and compliance hooks, with merchant and admin dashboards and APIs.",
    price: "Stablecoin Payments is a scoped project — projects typically start from USD 10,000, with a fixed quote after discovery covering corridors, stablecoins, ramp partners, compliance tooling and integrations.",
    timeline: "Typical software implementation is 3–5 weeks for a defined white-label configuration. Ramp, custody and banking partners onboard on their own timelines, separately from the software build.",
    licence: "Shivacha is a technology company, not a licensed money transmitter or virtual-asset service provider. Regulated activity runs through your licence or licensed ramp, custody and banking partners; Shivacha builds and integrates the software.",
    faqs: [
      {
        q: "How much does the Stablecoin Payment Platform cost?",
        a: "It is a scoped project — projects typically start from USD 10,000, with a fixed quote after a discovery call covering corridors, partners and compliance scope. There is no fixed published price because scope varies by market.",
      },
      {
        q: "How long does it take to launch stablecoin payments?",
        a: "Typical software implementation is 3–5 weeks for a defined white-label configuration. On/off-ramp, custody and banking partner onboarding and approvals run separately on those partners' timelines.",
      },
      {
        q: "Do I need a licence to offer stablecoin payments?",
        a: "In most markets, yes — money transmission or virtual-asset activity needs your own licence or licensed partners for ramps, custody and settlement. Shivacha provides the technology and integrates with your licensed partners; it is not itself a licensed institution.",
      },
      demoFaq("the Stablecoin Payment Platform"),
    ],
  },
  "rwa-platform": {
    what: "The Shivacha RWA Platform is a white-label real-world asset tokenization platform: asset onboarding, token issuance, investor portal, eligibility and compliance hooks, transfer controls, distributions and reporting.",
    price: "The RWA Tokenization Platform is a scoped project — projects typically start from USD 10,000, with a fixed quote after discovery covering asset type, jurisdiction, custody, compliance rules and integrations.",
    timeline: "Typical software implementation is 3–5 weeks for a defined white-label configuration (advanced builds 5–8+ weeks). Legal structuring, custody and any regulatory approvals run separately on their own timelines.",
    licence: "Shivacha is a technology company and does not provide legal, licensing or investment advice. Tokenized offerings must be structured under your legal advice and, where required, a licensed issuer, custodian or broker partner in your jurisdiction.",
    faqs: [
      {
        q: "How much does the RWA Tokenization Platform cost?",
        a: "It is a scoped project — projects typically start from USD 10,000, with a fixed quote after a discovery call covering asset type, jurisdiction, custody and compliance scope. There is no fixed published price because scope varies.",
      },
      {
        q: "How long does it take to launch an RWA tokenization platform?",
        a: "Typical software implementation is 3–5 weeks for a defined white-label configuration, and 5–8+ weeks for advanced builds. Legal structuring, custody onboarding and regulatory approvals are separate and run on their own timelines.",
      },
      {
        q: "Is tokenizing real-world assets regulated?",
        a: "In most jurisdictions, yes — offerings typically need legal structuring and may require a licensed issuer, custodian or broker. Shivacha builds the technology and integrates compliance hooks; it does not provide legal or investment advice.",
      },
      demoFaq("the RWA Tokenization Platform"),
    ],
  },
};
