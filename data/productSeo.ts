/**
 * Search-intent metadata for product pages: one primary keyword per product,
 * written the way buyers search ("<platform> development company").
 * title = <title> (brand appended by buildMetadata), h1 = visible heading and
 * internal-link anchor, description = meta description (140–158 chars).
 * priority 0.9 marks money pages in the sitemap.
 */
export interface ProductSeo {
  title: string;
  h1: string;
  description: string;
  priority?: number;
}

export const productSeo: Record<string, ProductSeo> = {
  // FinTech
  "crypto-card": {
    title: "Branded Card Platform Development Company",
    h1: "Branded Card Platform",
    description: "Launch your own branded card platform: virtual and physical cards, wallet funding, controls and settlement. Setup from USD 10,000. Request a demo.",
    priority: 0.9,
  },
  "digital-bank": {
    title: "Digital Banking Platform Development Company",
    h1: "Digital Banking Platform",
    description: "White-label digital banking platform for banks and licensed partners: core accounts, payments, lending hooks and back office. Request a demo.",
    priority: 0.9,
  },
  neobank: {
    title: "White Label Neobank Card Platform Development Company",
    h1: "White Label Neobank Card Platform",
    description: "White label neobank card platform with multi-currency accounts, payments, cards, KYC/KYB and ledger under your brand. Typical launch 3–4 weeks.",
    priority: 0.9,
  },
  "payment-gateway": {
    title: "White Label Payment Gateway Development Company",
    h1: "White Label Payment Gateway",
    description: "White label payment gateway with hosted checkout, tokenisation, multi-acquirer routing and reconciliation. Launch in 3–4 weeks. Request a demo.",
    priority: 0.9,
  },
  "payment-orchestration": {
    title: "Payment Orchestration Platform Development Company",
    h1: "Payment Orchestration Platform",
    description: "Payment orchestration platform that routes every transaction to the best provider with automatic failover, retries and analytics. Request a demo.",
  },
  "digital-wallet": {
    title: "Digital Wallet App Development Company",
    h1: "Digital Wallet Platform",
    description: "Digital wallet development: multi-currency balances, top-ups, P2P transfers, payments, cards and rewards in one white-label platform. Get a quote.",
    priority: 0.9,
  },
  "merchant-payment": {
    title: "Merchant Payment Platform Development Company",
    h1: "Merchant Payments Platform",
    description: "Merchant payment platform with onboarding, payment links, QR acceptance, omnichannel checkout and settlements in one system. Request a demo today.",
  },
  "card-management": {
    title: "Card Management System Development Company",
    h1: "Card Management System",
    description: "Card management system for issuing programmes: card lifecycle, limits, controls, transactions and processor integrations. Request a demo from Shivacha.",
    priority: 0.9,
  },
  "lending-platform": {
    title: "Lending Software Development Company",
    h1: "Lending Platform Software",
    description: "Lending software for origination, credit decisioning, servicing and collections — configurable end to end for banks and FinTechs. Request a demo.",
  },
  "remittance-platform": {
    title: "Money Transfer App Development Company",
    h1: "White Label Remittance Platform",
    description: "White label remittance and money transfer platform with transparent FX, payout networks, KYC and tracking. Typical launch 3–5 weeks. Get a quote.",
    priority: 0.9,
  },
  "banking-api": {
    title: "Banking API Development Company",
    h1: "Banking API Platform",
    description: "Banking API platform over any core: secure versioned APIs, sandbox, developer portal, consent and audit trails for open banking. Request a demo.",
  },
  "crypto-payment": {
    title: "Crypto Payment Gateway Development Company",
    h1: "White Label Crypto Payment Gateway",
    description: "White label crypto payment gateway: accept digital assets with checkout, invoices, multi-chain support and fiat settlement. Request a demo today.",
    priority: 0.9,
  },
  "stablecoin-payment": {
    title: "Stablecoin Payment Platform Development Company",
    h1: "Stablecoin Payment Platform",
    description: "Stablecoin payment platform for dollar payments, payouts and settlement on stablecoin rails, with on/off-ramp and treasury. Request a demo today.",
    priority: 0.9,
  },
  "web3-neobank": {
    title: "Web3 Neobank Development Company",
    h1: "Web3 Neobank Platform",
    description: "Web3 neobank platform for fiat and digital assets: accounts, cards, swaps and transfers in one white-label app. Talk to Shivacha about your launch.",
  },
  "hybrid-wallet": {
    title: "Hybrid Wallet Development Company",
    h1: "Hybrid Wallet Platform",
    description: "Hybrid wallet for local currency, dollars, stablecoins and tokens — one balance, cards and transfers in a white-label app. Request a demo today.",
  },
  "hybrid-payment-platform": {
    title: "Hybrid Payment Platform Development Company",
    h1: "Hybrid Payments Platform",
    description: "Hybrid payment platform accepting cards, bank transfers and stablecoins, with settlement in fiat or digital assets. Request a demo from Shivacha.",
  },
  // Web3 / digital assets
  "p2p-trading-platform": {
    title: "White Label P2P Crypto Exchange Development Company",
    h1: "White Label P2P Crypto Trading Platform",
    description: "White label P2P crypto exchange with escrow, trade chat, disputes and merchant tools. Typical software launch 3–4 weeks. Request a demo today.",
    priority: 0.9,
  },
  "crypto-exchange": {
    title: "White Label Crypto Exchange Development Company",
    h1: "White Label Crypto Exchange Platform",
    description: "White label crypto exchange platform: matching engine, wallets, liquidity, P2P, KYC/AML and admin. Typical launch 3–4 weeks. Request a demo.",
    priority: 0.9,
  },
  "crypto-wallet": {
    title: "White Label Crypto Wallet Development Company",
    h1: "White Label Crypto Wallet",
    description: "White label crypto wallet development: multi-chain custodial or MPC wallets, swap, send and receive, admin and API. Launch in 2–3 weeks. Demo.",
    priority: 0.9,
  },
  "rwa-platform": {
    title: "RWA Tokenization Platform Development Company",
    h1: "RWA Tokenization Platform",
    description: "RWA tokenization platform to issue and manage real-world asset tokens: onboarding, investor portal, compliance hooks and reporting. Request demo.",
    priority: 0.9,
  },
  "digital-asset-platform": {
    title: "Digital Asset Platform Development Company",
    h1: "Digital Asset Brokerage & Custody Platform",
    description: "Institutional digital asset platform: brokerage, custody integration, treasury, trading policies and reporting in one system. Request a demo today.",
  },
  "tokenization-platform": {
    title: "Asset Tokenization Platform Development Company",
    h1: "Asset Tokenization Platform",
    description: "Asset tokenization platform for many issuers and asset classes: issuance, cap table, distributions and transfer rules. Request a demo from Shivacha.",
  },
  "token-launch-platform": {
    title: "Token Launch Platform Development Company",
    h1: "Token Launch Platform",
    description: "Token launch platform to deploy, distribute and manage tokens with vesting, claims and treasury controls. Typical launch 3–4 weeks. Get a quote.",
  },
  "defi-platform": {
    title: "White Label DeFi Platform Development Company",
    h1: "White Label DeFi Platform",
    description: "White label DeFi platform: DEX/AMM swaps, lending, vaults and staking modules with risk controls built in. Typical launch 4–6 weeks. Request demo.",
  },
  "staking-platform": {
    title: "Crypto Staking Platform Development Company",
    h1: "White Label Staking Platform",
    description: "Crypto staking platform with native and liquid staking, validator integration, rewards and unbonding dashboards. Typical launch 3–4 weeks. Demo.",
  },
  "web3-wallet": {
    title: "Web3 Wallet Development Company",
    h1: "Web3 Wallet Platform",
    description: "Web3 wallet development: self-custody smart wallet with passkeys, gas sponsorship and multi-chain assets for your product. Request a demo today.",
  },
  "nft-marketplace": {
    title: "NFT Marketplace Development Company",
    h1: "NFT Marketplace Platform",
    description: "NFT marketplace development for brands, creators and games: minting, listings, auctions, royalties and wallet checkout. Request a demo from Shivacha.",
  },
  "dao-platform": {
    title: "DAO Platform Development Company",
    h1: "DAO Governance Platform",
    description: "DAO platform for governance, treasury and contributor tooling: proposals, voting, multisig controls and reporting. Talk to Shivacha about your build.",
  },
  "web3-launchpad": {
    title: "Crypto Launchpad Development Company",
    h1: "White Label Crypto Launchpad",
    description: "White label crypto launchpad: project listings, allowlists, token sales, vesting and KYC in one platform. Typical launch 3–4 weeks. Request demo.",
  },
  "blockchain-explorer": {
    title: "Blockchain Explorer Development Company",
    h1: "Blockchain Explorer Platform",
    description: "Custom blockchain explorer for any network: blocks, transactions, addresses, tokens and APIs with your branding. Request a demo from Shivacha today.",
  },
  // AI
  "ai-saas": {
    title: "White Label AI SaaS Platform Development Company",
    h1: "White Label AI Platform",
    description: "White label AI SaaS platform foundations: multi-tenancy, model routing, billing, knowledge base and admin — ready for your product. Request a demo.",
  },
  "ai-agent-platform": {
    title: "Enterprise AI Solution Development Company",
    h1: "Enterprise AI Solution",
    description: "Enterprise AI solution: governed AI agents and copilots connected to your documents and systems, with approvals and audit logs. Request a demo.",
    priority: 0.9,
  },
  "ai-customer-support": {
    title: "AI Customer Support Platform Development Company",
    h1: "AI Customer Operations Platform",
    description: "AI customer support platform that resolves, not just responds: grounded answers, human handoff, ticketing and analytics. Typical launch 3–4 weeks.",
  },
  "ai-sales-agent": {
    title: "AI Sales Agent Development Company",
    h1: "AI Sales Agent Platform",
    description: "AI sales agent that qualifies, researches and books meetings inside your CRM, with human approval controls and full activity logs. Request a demo.",
  },
  "ai-workflow-automation": {
    title: "AI Workflow Automation Development Company",
    h1: "AI Workflow Automation Platform",
    description: "AI workflow automation platform orchestrating rules, integrations, AI and people across your processes. Typical implementation 2–4 weeks. Demo.",
  },
  "ai-analytics": {
    title: "AI Analytics Platform Development Company",
    h1: "AI Analytics Platform",
    description: "AI analytics platform: ask questions of your data in plain language and get governed, verifiable answers with lineage. Request a demo from Shivacha.",
  },
  "ai-copilot": {
    title: "AI Copilot Development Company",
    h1: "AI Copilot Platform",
    description: "Embed a context-aware AI copilot into your product or internal tools, grounded in your data with permissions and guardrails. Request a demo today.",
  },
  "ai-document-processing": {
    title: "AI Document Processing Development Company",
    h1: "AI Document Processing Platform",
    description: "AI document processing to extract, validate and route data from invoices, contracts and forms into your systems. Request a demo from Shivacha today.",
  },
  "voice-ai": {
    title: "Voice AI Agent Development Company",
    h1: "Voice AI Platform",
    description: "Voice AI agents for inbound and outbound calls: natural low-latency conversations, CRM integration and human handoff. Request a demo from Shivacha.",
  },
  // Digital / enterprise
  "crm-platform": {
    title: "Custom CRM Software Development Company",
    h1: "CRM Platform",
    description: "Custom CRM software you own: configurable pipelines, automation and AI built in, deployed in your cloud without per-seat lock-in. Request a demo.",
  },
  "erp-platform": {
    title: "Custom ERP Software Development Company",
    h1: "ERP Platform",
    description: "Custom ERP software for finance, inventory, procurement and operations — modular, integrated and deployed in your environment. Request a demo.",
  },
  "marketplace-platform": {
    title: "Online Marketplace Development Company",
    h1: "Marketplace Platform",
    description: "Online marketplace development: listings, matching, payments, trust and seller tools for multi-sided platforms. Request a demo from Shivacha today.",
  },
  "ecommerce-platform": {
    title: "Ecommerce Platform Development Company",
    h1: "Ecommerce Platform",
    description: "Headless ecommerce platform development with fast storefronts, flexible catalogues, checkout and integrations. Request a demo from Shivacha today.",
  },
  "booking-platform": {
    title: "Booking Platform Development Company",
    h1: "Booking & Scheduling Platform",
    description: "Booking platform development for services, venues, travel and rentals: scheduling, payments, reminders and admin. Request a demo from Shivacha.",
  },
  "enterprise-portal": {
    title: "Enterprise Portal Development Company",
    h1: "Enterprise Portal Platform",
    description: "Enterprise portal development: secure self-service for customers, partners, suppliers and employees with SSO and integrations. Request a demo.",
  },
  "learning-platform": {
    title: "Learning Management System Development Company",
    h1: "Learning Management Platform",
    description: "Learning management system for academies, enterprises and certification programmes: courses, assessments and reporting. Request a demo from Shivacha.",
  },
  "logistics-platform": {
    title: "Logistics Software Development Company",
    h1: "Logistics Platform",
    description: "Logistics software for dispatch, tracking and delivery operations in one platform, with driver apps and customer notifications. Request a demo.",
  },
  // Cloud
  "cloud-landing-zone": {
    title: "Cloud Landing Zone Development Company",
    h1: "Cloud Landing Zone",
    description: "Secure, well-architected cloud landing zone deployed as code: accounts, networks, guardrails, identity and logging. Typical setup 1–2 weeks. Demo.",
  },
  "developer-platform": {
    title: "Internal Developer Platform Engineering Company",
    h1: "Internal Developer Platform",
    description: "Internal developer platform with golden paths, self-service environments, CI/CD and guardrails for product teams. Request a demo from Shivacha.",
  },
  "observability-stack": {
    title: "Observability Platform Development Company",
    h1: "Observability Stack",
    description: "Observability platform with metrics, logs, traces, SLOs and alerting on open standards, ready to run in your cloud. Typical setup 1–2 weeks.",
  },
};

export const productSeoFor = (slug: string): ProductSeo | undefined => productSeo[slug];
