import type { NextConfig } from "next";

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net https://snap.licdn.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  // Server text-to-speech replies are played from blob: URLs.
  "media-src 'self' blob:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://www.facebook.com https://px.ads.linkedin.com https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com https://www.youtube-nocookie.com https://calendly.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // microphone: voice AI employees (asked only when the user presses the mic). geolocation: employee check-in.
  // Both are limited to this origin; the browser still asks the user. Camera stays off.
  { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(self), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const commercialRedirects: [string, string][] = [
  ...[
    "blockchain-development",
    "web3-development",
    "smart-contract-development",
    "defi-development",
    "token-development",
    "crypto-exchange-development",
    "crypto-wallet-development",
    "fintech-development",
    "neobank-development",
    "ai-development",
    "saas-development",
    "mobile-app-development",
    "web-development",
    "mvp-development",
  ].map((s): [string, string] => [s, s]),
  ["payment-solutions", "payment-platform-development"],
  ["ai-agent-development", "ai-agents"],
  ["enterprise-software-development", "enterprise-software"],
  ["crypto-payment-gateway-development", "crypto-payment-gateway"],
  ["stablecoin-development", "stablecoin-platform-development"],
  ["digital-asset-platform-development", "digital-asset-platform"],
  ["p2p-crypto-exchange-development", "p2p-exchange-development"],
  ["digital-banking-development", "digital-banking-development"],
];

/** White-label keyword URLs → the canonical product page (one page per product, no duplicates). */
const whiteLabelRedirects: [string, string][] = [
  ["white-label-crypto-exchange", "crypto-exchange"],
  ["white-label-crypto-exchange-development", "crypto-exchange"],
  ["white-label-crypto-wallet", "crypto-wallet"],
  ["white-label-neobank", "neobank"],
  ["crypto-card-development", "crypto-card"],
  ["crypto-card-platform", "crypto-card"],
  ["rwa-tokenization-platform", "rwa-platform"],
  ["white-label-p2p-exchange", "p2p-trading-platform"],
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  // WHATSAPP_SALES_NUMBER (server env, digits only) is the single source for the primary sales line;
  // it is inlined as a public value because wa.me links are rendered in the browser.
  env: { NEXT_PUBLIC_WHATSAPP_SALES_NUMBER: process.env.WHATSAPP_SALES_NUMBER || process.env.NEXT_PUBLIC_WHATSAPP_SALES_NUMBER || "" },
  // Media uploads go through a Server Action; stay under Vercel's 4.5 MB function request limit.
  experimental: {
    serverActions: { bodySizeLimit: "4.5mb" },
    // Tree-shake the big icon packs so only the icons actually used ship.
    optimizePackageImports: ["lucide-react", "simple-icons"],
  },
  images: {
    // Photos ship pre-optimised as light WebP (15-180KB). The on-the-fly
    // optimizer on the small VPS took 1.3-2.3s per image and timed out under
    // load, so images appeared not to load. Serve the files directly.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    // Content column caps at 1600px; 2048/3840 variants only made the
    // optimizer (and every first visit) slower for no visible gain.
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Optimised variants are immutable per source+width: cache them for 30 days
    // instead of re-optimising on the VPS after the short default TTL.
    minimumCacheTTL: 2592000,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/search-index.json",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }],
      },
      {
        source: "/photos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    // Legacy URLs from the previous shivacha.com site.
    return [
      // One canonical host: www duplicates the apex site, so send it to shivacha.com.
      { source: "/:path*", has: [{ type: "host", value: "www.shivacha.com" }], destination: "https://shivacha.com/:path*", permanent: true },
      { source: "/about", destination: "/company/about", permanent: true },
      { source: "/team", destination: "/company/leadership", permanent: true },
      { source: "/why-us", destination: "/company/engineering", permanent: true },
      { source: "/hire-us", destination: "/hire-developers", permanent: true },
      { source: "/solutions/blockchain", destination: "/capabilities/web3", permanent: true },
      { source: "/nginx", destination: "/technologies/nginx", permanent: true },
      { source: "/linux", destination: "/technologies/linux", permanent: true },
      { source: "/south-africa", destination: "/markets/south-africa", permanent: true },
      // Short regional URLs → the existing market pages (one canonical page per market, no duplicate content).
      ...["usa", "uk", "uae", "saudi-arabia", "europe", "africa", "singapore", "australia", "canada"].map((m) => ({ source: `/${m}`, destination: `/markets/${m}`, permanent: true })),
      { source: "/company/contact", destination: "/contact", permanent: false },
      // Short commercial URLs → canonical /services/* pages (existing URL architecture).
      ...commercialRedirects.map(([from, to]) => ({ source: `/${from}`, destination: `/services/${to}`, permanent: true })),
      ...whiteLabelRedirects.map(([from, to]) => ({ source: `/${from}`, destination: `/products/${to}`, permanent: true })),
      { source: "/solutions/fintech-development", destination: "/services/fintech-development", permanent: true },
      { source: "/products/rwa-tokenization", destination: "/products/rwa-platform", permanent: true },
      { source: "/dedicated-development-team", destination: "/dedicated-teams", permanent: true },
      { source: "/partners", destination: "/company/partners", permanent: true },
      // Search Console 404s (24 Dec 2026): old WordPress-era URLs Google still crawls.
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/team/:slug", destination: "/company/leadership", permanent: true },
      { source: "/smart-contract-development-auditing-tokenization-solutions", destination: "/services/smart-contract-development", permanent: true },
      { source: "/top-data-tokenization-solutions", destination: "/services/rwa-tokenization", permanent: true },
      { source: "/top-10-blockchains-for-rwa-tokenization-platform-development", destination: "/services/rwa-tokenization", permanent: true },
      { source: "/top-crypto-wallet-app-development-company", destination: "/services/crypto-wallet-development", permanent: true },
      { source: "/top-cryptocurrency-exchange-development-companies-in-2025", destination: "/services/crypto-exchange-development", permanent: true },
      { source: "/solutions/mobile-app-development-2", destination: "/services/mobile-app-development", permanent: true },
      { source: "/industries/industry-manufacturing", destination: "/industries", permanent: true },
      { source: "/want-an-8-figure-raise-like-solaxy-your-ico-development-blueprint-starts-here", destination: "/insights", permanent: true },
      { source: "/major-insurance-provider-saves-750k-per-month-with-big-data-migration", destination: "/resources/case-studies", permanent: true },
      { source: "/author/:slug", destination: "/insights", permanent: true },
      { source: "/tag/:slug", destination: "/insights", permanent: true },
      { source: "/category/:slug", destination: "/insights", permanent: true },
      { source: "/brand", destination: "/company/about", permanent: true },
      { source: "/feed", destination: "/insights", permanent: true },
      { source: "/comments/feed", destination: "/insights", permanent: true },
      { source: "/index.php/feed", destination: "/insights", permanent: true },
      { source: "/index.php/comments/feed", destination: "/insights", permanent: true },
      { source: "/:path+/feed", destination: "/insights", permanent: true },
      { source: "/favicon.ico", destination: "/icon.svg", permanent: false },
    ];
  },
};

export default nextConfig;
