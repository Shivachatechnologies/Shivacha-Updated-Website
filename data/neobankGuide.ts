import type { FAQ } from "./types";

/**
 * Flagship guide content for /products/neobank — the "white label neobank
 * card platform company" money page.
 *
 * Truth rules (same as data/productAnswers.ts):
 * - Shivacha is a technology company, not a licensed bank or card issuer.
 * - Confirmed price only: Branded Card setup USD 10,000 + USD 499/month.
 *   The full neobank platform is scoped; projects typically start from
 *   USD 10,000 with a fixed quote after discovery.
 * - 3–4 weeks is software implementation for a defined configuration;
 *   licensed-partner approval and BIN sponsorship run separately.
 * - Source-code / IP rights are whatever the signed agreement says —
 *   no blanket ownership claim is made here.
 * - Card controls are platform capabilities; final availability depends
 *   on the issuing partner / processor contracted for the programme.
 */

export const neobankWhoFor: { title: string; text: string }[] = [
  {
    title: "Fintech founders launching a digital bank",
    text: "You have the audience, the proposition and a route to a licensed partner, and you need accounts, cards and an operations console without spending your first year rebuilding banking foundations.",
  },
  {
    title: "EMIs and licensed institutions",
    text: "You already hold, or are obtaining, the regulated permissions and need the customer-facing platform — onboarding, multi-currency accounts, payments, cards and back office — under your own brand.",
  },
  {
    title: "Banks digitising a product line",
    text: "A mobile-first neobank front end and card programme that can sit alongside existing core systems, integrated through APIs rather than replacing everything at once.",
  },
  {
    title: "Niche and community neobanks",
    text: "A bank built for freelancers, creators, students, a profession or a diaspora community, where the proposition is specific and the platform must be configurable around it.",
  },
  {
    title: "Brands embedding banking",
    text: "Platforms and consumer brands adding accounts and branded cards inside an existing product, with the banking experience carrying your identity end to end.",
  },
  {
    title: "Multi-currency and cross-border propositions",
    text: "Accounts and cards for international users, with partner integrations chosen per market instead of being locked into one provider's footprint.",
  },
];

export const neobankLaunchSteps: { week: string; title: string; points: string[] }[] = [
  {
    week: "Week 1",
    title: "Scope, brand and partner route",
    points: [
      "Discovery call and fixed-scope proposal: markets, account types, card programme, modules and integrations.",
      "Brand system applied to the white-label apps and web experience — your name, colours and design language.",
      "Licensed banking / issuing partner route confirmed in parallel; partner onboarding starts on the partner's own timeline.",
    ],
  },
  {
    week: "Week 2",
    title: "Platform configuration and integrations",
    points: [
      "Multi-currency accounts, double-entry ledger, payments and admin / operations console configured to your business model.",
      "KYC/KYB onboarding wired to your chosen verification provider, with review queues for your compliance team.",
      "Card issuing integration built against the processor / issuing partner sandbox: virtual and physical card flows.",
    ],
  },
  {
    week: "Week 3",
    title: "Apps, card controls and testing",
    points: [
      "Customer apps and web banking completed with in-app card controls, limits, alerts and support flows.",
      "End-to-end testing: onboarding, funding, payments, card transactions, disputes and reconciliation reports.",
      "Your team runs user-acceptance testing on a staging environment with test accounts and test cards.",
    ],
  },
  {
    week: "Week 4",
    title: "Deployment, handover and launch readiness",
    points: [
      "Production deployment into your cloud environment, with monitoring, backups and access controls in place.",
      "Operations training and handover: KYC review, limits, disputes, treasury views and reporting.",
      "Software is launch-ready; public go-live follows your licensed partner's approval and BIN sponsorship, which run separately from the build.",
    ],
  },
];

export const neobankCostIncluded: string[] = [
  "White-label customer apps and web banking under your brand",
  "Multi-currency accounts, payments and double-entry ledger configuration",
  "Virtual and physical card programme integration with your issuing partner",
  "KYC/KYB onboarding flows connected to your verification provider",
  "Admin and operations console: support, limits, disputes and reporting",
  "Deployment into your cloud, testing, training and launch handover",
];

export const neobankCostSeparate: string[] = [
  "Licensed banking / BaaS partner fees and any BIN sponsorship costs",
  "Card scheme, processor and per-card production / shipping charges",
  "KYC/KYB provider, sanctions-screening and transaction-monitoring fees",
  "Cloud hosting, app-store and third-party API usage",
  "Your legal, licensing and compliance costs in each market",
  "Custom scope beyond the agreed configuration, quoted before work starts",
];

export const neobankComparison: { label: string; whiteLabel: string; fromZero: string }[] = [
  {
    label: "Time to a working platform",
    whiteLabel: "Typically 3–4 weeks of software implementation for a defined configuration (advanced builds 4–6+ weeks), because accounts, ledger, cards and admin already exist.",
    fromZero: "Foundations must be designed, built and tested first — onboarding, ledger, card flows and back office — before any customer-facing differentiation can start.",
  },
  {
    label: "Upfront cost structure",
    whiteLabel: "A scoped implementation project — projects typically start from USD 10,000, fixed-quoted after discovery — plus your partner and operating fees.",
    fromZero: "A full product and engineering team carried for the whole build, with cost rising as scope, integrations and rework accumulate.",
  },
  {
    label: "Partner integrations",
    whiteLabel: "Adapter-based integration with your chosen BaaS, issuing, KYC and payment partners, so providers can be changed market by market.",
    fromZero: "Every partner integration is designed and built individually, including the abstraction layer if you want provider independence later.",
  },
  {
    label: "Customisation",
    whiteLabel: "Brand, modules, workflows, limits and business rules configured to your proposition; deeper changes are scoped engineering work.",
    fromZero: "Complete freedom, paid for in build time — including for commodity features customers never see.",
  },
  {
    label: "Maintenance and upgrades",
    whiteLabel: "Platform maintenance and support can be agreed with Shivacha, while your team focuses on growth and operations.",
    fromZero: "Your team owns every fix, upgrade, security patch and partner API change from day one.",
  },
  {
    label: "Delivery risk",
    whiteLabel: "You evaluate a working platform and admin console in a demo before committing, and launch scope is fixed in the proposal.",
    fromZero: "Risk sits in estimates: ledger correctness, card edge cases and compliance workflows are only proven late in the build.",
  },
  {
    label: "Source code and IP",
    whiteLabel: "Deployment in your cloud, with code access, licence scope and IP rights for custom work defined in the agreement before the project starts.",
    fromZero: "You own what your team builds, subject to employee and contractor agreements — and you carry the full cost of creating it.",
  },
];

export const neobankCardControls: { title: string; text: string }[] = [
  {
    title: "Freeze and unfreeze instantly",
    text: "Customers can freeze a lost or misplaced card in the app and unfreeze it when found, without calling support; your operations team can do the same from the admin console.",
  },
  {
    title: "Spending and ATM limits",
    text: "Daily and per-transaction limits for purchases and ATM withdrawals, set by the customer within ceilings your risk team defines per account tier.",
  },
  {
    title: "Channel toggles",
    text: "Switch ATM, in-store (POS), e-commerce, contactless and international transactions on or off per card, so a card used only online never works at an ATM.",
  },
  {
    title: "Virtual cards for online spending",
    text: "Issue virtual cards instantly for e-commerce and subscriptions, with the option to delete and reissue a number if it is ever exposed.",
  },
  {
    title: "PIN management",
    text: "PIN view / change flows in the app where the issuing partner supports them, with secure delivery for physical-card PINs.",
  },
  {
    title: "Real-time alerts",
    text: "Push and in-app notifications for approvals, declines, ATM withdrawals and limit changes, so customers spot unfamiliar activity immediately.",
  },
  {
    title: "Disputes and fraud reporting",
    text: "In-app transaction reporting that opens a dispute case in your operations console, with status tracking for the customer and your support team.",
  },
  {
    title: "Replacement and reissue",
    text: "Lost, stolen or expired card replacement flows, with the old card blocked and the new card activated in the app on arrival.",
  },
];

export const neobankOwnership: { title: string; text: string }[] = [
  {
    title: "Deployed in your environment",
    text: "The platform is deployed into your cloud account, so your customer data, configuration and operations stay under your control and your data-residency rules.",
  },
  {
    title: "Rights defined before work starts",
    text: "Code access, licence scope, and IP rights for customisations built for you are written into the agreement before the project begins — you know exactly what you own, what you license and what remains Shivacha platform IP.",
  },
  {
    title: "Partner components stay with partners",
    text: "Banking, issuing, KYC and other regulated services are provided by your licensed partners under their own terms; Shivacha integrates them and does not claim ownership of partner systems.",
  },
  {
    title: "No lock-in by design",
    text: "Partner abstraction and an independent double-entry ledger make changing BaaS or issuing partners significantly easier than on a closed, single-provider stack.",
  },
];

export const neobankFaqs: FAQ[] = [
  {
    q: "What does a white label neobank card platform company actually provide?",
    a: "Shivacha provides the software platform and implementation: white-label customer apps and web banking, multi-currency accounts, payments, virtual and physical cards, KYC/KYB onboarding, a double-entry ledger and an admin console, deployed under your brand in your cloud. Regulated services — holding funds and issuing cards — run through your own licence or a licensed banking and issuing partner; Shivacha is the technology provider, not a licensed bank or card issuer.",
  },
  {
    q: "How much does a white label neobank card platform cost?",
    a: "Projects typically start from USD 10,000, with a fixed quote after a short discovery call covering accounts, cards, partners and integrations — there is no single published price for the full platform because scope varies by market. For reference, Branded Card setup on its own is USD 10,000 plus USD 499/month. Licensed-partner, scheme, processor, KYC-provider and cloud fees are separate and are charged by those providers, not bundled into the implementation price.",
  },
  {
    q: "How long does it take to launch a white label neobank with cards?",
    a: "Typical software implementation is 3–4 weeks for a defined white-label configuration, and 4–6+ weeks for advanced builds. That covers scope and branding, platform configuration, partner integrations, testing, deployment and handover. Accounts and cards go live subject to your licensed banking / issuing partner's approval and BIN sponsorship, which run on the partner's timeline, separately from the software build.",
  },
  {
    q: "Do I need a banking licence to launch a neobank?",
    a: "You need a regulated route for accounts and cards: your own banking or e-money licence, or a licensed banking and card-issuing partner (often a BaaS provider) that you contract with. Shivacha builds and integrates the platform with that partner and helps you plan the integration, but it does not provide a licence and is not itself a licensed institution.",
  },
  {
    q: "Do I own the source code and IP?",
    a: "Deployment is in your cloud, and code access, licence scope and IP rights for custom work are defined in the signed agreement before the project starts, so there is no ambiguity about what you own, what you license and what remains Shivacha platform IP. Third-party and licensed-partner components remain under their owners' terms. If full source-code transfer is a requirement, raise it during discovery so it can be scoped and priced in the proposal.",
  },
  {
    q: "What card controls do customers get?",
    a: "In-app freeze and unfreeze, spending and ATM limits, channel toggles for ATM, in-store, e-commerce, contactless and international use, instant virtual cards, PIN management where the issuer supports it, real-time transaction alerts, dispute reporting and replacement-card flows. Your operations team manages ceilings, blocks and disputes from the admin console. Final control availability depends on the issuing partner and processor contracted for your programme.",
  },
  {
    q: "Can we offer both virtual and physical cards?",
    a: "Yes. Virtual cards can be issued instantly in the app for online spending, and physical cards are produced and shipped through the issuing partner's card bureau under your brand design. Card production, shipping and scheme fees are charged by the partner and are separate from Shivacha's implementation price.",
  },
  {
    q: "Can I see a demo before committing?",
    a: "Yes. Request a demo at https://shivacha.com/request-demo and Shivacha will walk you through the live product, the customer app, card controls and the admin console, and how the platform would be customised for your market, partners and integrations. You receive the fixed-scope proposal and price guidance after that discovery conversation, not before you have seen the product.",
  },
];
