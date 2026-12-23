import Image from "next/image";
import type { DivisionId } from "@/data/types";
import { cn } from "@/lib/cn";

/**
 * Real photography only (Pexels, see public/photos/CREDITS.md) — no
 * AI-generated imagery, no fake dashboard mockups. Every photo carries the
 * Shivacha logo badge so the brand is visible inside the image itself.
 * Photo choice is topic-aware: each product/service/industry gets a photo
 * that matches what it is, with a per-division pool as fallback so the same
 * picture is not repeated across the site.
 */
type Photo = { src: string; alt: string };
const p = (name: string, alt: string): Photo => ({ src: `/photos/${name}.webp`, alt });

const pools: Record<string, Photo[]> = {
  ai: [
    p("dev-team", "Engineering team building enterprise AI software"),
    p("support-headset", "Support specialist working with an AI-assisted console"),
    p("tablet-analytics", "Team reviewing AI analytics on a tablet"),
    p("engineer-window", "AI engineer at work in a modern office"),
    p("analytics-team", "Team analysing model results together"),
    p("laptop-work", "Operator running an AI workflow"),
  ],
  digital: [
    p("laptop-code", "Engineer writing production software"),
    p("code-screen", "Production code on screen"),
    p("dev-team", "Product engineering team at work"),
    p("woman-laptop", "Designer and engineer shaping a product"),
    p("desk-office", "Modern product studio desk"),
    p("phone-laptop", "Mobile and web product together"),
  ],
  fintech: [
    p("mobile-banking", "Customer using a digital bank on mobile"),
    p("card-laptop", "Customer paying with a branded card online"),
    p("signing", "Banking agreement being signed"),
    p("money-calc", "Finance team reconciling accounts"),
    p("handshake", "FinTech partnership handshake"),
    p("city-aerial", "Financial district from above"),
  ],
  web3: [
    p("trader-screens", "Digital asset markets on trading screens"),
    p("phone-markets", "Trader following markets on mobile"),
    p("crypto-laptop", "Digital assets and market data on a laptop"),
    p("trading-chart", "Market chart on a trading desk"),
    p("stock-board", "Live market board"),
    p("chart-analysis", "Analyst studying market charts"),
  ],
  "digital-assets": [
    p("trader-desk", "Trader monitoring digital asset markets"),
    p("phone-trading", "Trading from a phone beside a laptop"),
    p("trader-screens", "Digital asset markets on trading screens"),
    p("crypto-laptop", "Digital assets and market data on a laptop"),
    p("trading-chart", "Market chart on a trading desk"),
    p("stock-board", "Live market board"),
  ],
  cloud: [
    p("datacenter", "Cloud data centre corridor"),
    p("engineer-window", "Cloud engineer at work"),
    p("dev-team", "Platform team reviewing a system"),
    p("code-screen", "Infrastructure code on screen"),
    p("laptop-code", "Engineer shipping to production"),
  ],
  product: [
    p("team-table", "Product team planning a platform launch"),
    p("meeting-team", "Leadership team in a working session"),
    p("planning-table", "Team planning a roadmap together"),
    p("meeting-office", "Enterprise team reviewing a launch plan"),
    p("women-meeting", "Founders reviewing product plans"),
    p("team-top", "Team collaborating around a table"),
  ],
};

/** Topic keyword → photo, checked before the division pool. */
const topicPhotos: [RegExp, Photo][] = [
  [/card|neobank|banking|wallet|payment|gateway|remittance|stablecoin/i, p("mobile-banking", "Customer using a digital bank and card on mobile")],
  [/exchange|trading|p2p|defi|dex|market/i, p("trader-screens", "Digital asset markets on trading screens")],
  [/rwa|tokeniz|real estate|property|asset/i, p("real-estate", "Property professional reviewing a real-world asset")],
  [/health|medical|clinic|hospital|pharma/i, p("healthcare", "Healthcare professional at work")],
  [/retail|commerce|ecommerce|shop|booking|travel|hotel/i, p("ecommerce", "Online commerce on a laptop")],
  [/logistic|warehouse|supply|inventory|manufactur/i, p("warehouse-aisle", "Modern warehouse aisle")],
  [/support|helpdesk|call|voice|chat|customer/i, p("support-headset", "Support specialist helping a customer")],
  [/sales|crm|lead|marketing|growth|seo|ads/i, p("analytics-laptop", "Sales and marketing analytics on a laptop")],
  [/analytics|data|report|dashboard|insight|bi\b/i, p("tablet-analytics", "Team reviewing analytics on a tablet")],
  [/security|compliance|kyc|aml|risk|fraud|audit|governance/i, p("signing", "Compliance agreement being signed")],
  [/cloud|devops|infrastructure|kubernetes|migration/i, p("datacenter", "Cloud data centre corridor")],
  [/document|ocr|invoice|finance|accounting|billing/i, p("money-calc", "Finance team reconciling accounts")],
  [/education|learning|school|training/i, p("planning-table", "Team learning and planning together")],
  [/hr|hiring|recruit|people|team/i, p("meeting-handshake", "Team welcoming a new colleague")],
  [/ai|agent|copilot|automation|workflow|ml\b|llm/i, p("dev-team", "Engineering team building enterprise AI software")],
  [/mobile|app|ios|android/i, p("phone-laptop", "Mobile app beside a laptop")],
  [/design|ux|ui\b|brand/i, p("woman-laptop", "Designer shaping a digital product")],
  [/city|global|office|company|career/i, p("city-aerial", "Global business district from above")],
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function pickPhoto(division: string, topic = "", variant = 0): Photo {
  const t = topic.trim();
  if (t && variant === 0) {
    for (const [re, photo] of topicPhotos) if (re.test(t)) return photo;
  }
  const pool = pools[division] ?? pools.product;
  return pool[(hash(t || division) + variant) % pool.length];
}

/** Shivacha logo inside the image: white pill, top-left, always visible. */
export function LogoBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute top-3 left-3 z-10 flex items-center rounded-full bg-white/95 py-1 pr-3 pl-2 shadow-[0_8px_24px_-8px_rgb(4_16_31/0.55)] ring-1 ring-black/5 backdrop-blur",
        className,
      )}
    >
      <Image src="/brand/shivacha-logo-dark.svg?v=5" alt="" width={110} height={29} unoptimized className="h-[15px] w-auto sm:h-[17px]" />
    </span>
  );
}

export function DivisionArt({
  division,
  topic,
  className,
  label,
  priority,
  variant = 0,
}: {
  division: DivisionId | "product";
  topic?: string;
  className?: string;
  label?: string;
  priority?: boolean;
  variant?: number;
}) {
  const photo = pickPhoto(division, topic ?? label ?? "", variant);
  const caption = (topic || label || "").replace(/\s+illustration$/i, "").trim();
  return (
    <figure className={cn("relative isolate aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-line shadow-[0_40px_100px_-40px_rgb(1_40_90/0.45)]", className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 560px"
        className="object-cover"
        priority={priority}
        loading={priority ? undefined : "lazy"}
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050c18]/65 via-transparent to-transparent" />
      <LogoBadge />
      {caption && (
        <figcaption className="absolute bottom-4 left-4 max-w-[85%] rounded-full bg-[#050c18]/55 px-3.5 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Company / careers hero: real city skyline at night with the office network over it. */
export function GlobeHero({ className, priority }: { className?: string; priority?: boolean }) {
  const offices = [
    { label: "Dallas", sub: "USA", x: 17, y: 34 },
    { label: "London", sub: "UK", x: 49, y: 22 },
    { label: "Gurgaon", sub: "India · HQ", x: 83, y: 37 },
  ];
  return (
    <figure
      aria-label="Shivacha offices in Dallas, London and Gurgaon"
      className={cn(
        "relative isolate aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#050c18] text-white shadow-[0_40px_100px_-40px_rgb(1_40_90/0.6)]",
        className,
      )}
    >
      <Image
        src="/photos/city-aerial.webp"
        alt="Global financial district from above"
        fill
        sizes="(max-width: 1024px) 100vw, 640px"
        className="object-cover"
        priority={priority}
        loading={priority ? undefined : "lazy"}
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050c18]/70 via-transparent to-[#050c18]/25" />
      <LogoBadge />
      <svg aria-hidden viewBox="0 0 512 384" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="none">
        <path d="M87 131 Q170 40 251 84" stroke="#66bfff" strokeOpacity="0.8" strokeWidth="1.4" />
        <path d="M251 84 Q340 44 425 142" stroke="#66bfff" strokeOpacity="0.8" strokeWidth="1.4" />
        <path d="M87 131 Q256 216 425 142" stroke="#66bfff" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 6" />
      </svg>
      {offices.map((o) => (
        <div key={o.label} aria-hidden className="absolute -translate-x-1/2" style={{ left: `${o.x}%`, top: `${o.y}%` }}>
          <span className="mx-auto block size-2.5 rounded-full bg-white shadow-[0_0_0_6px_rgb(1_149_255/0.35)]" />
          <div className="mt-2.5 rounded-xl border border-white/15 bg-[#0d1b2e]/85 px-2.5 py-1.5 text-center shadow-xl backdrop-blur">
            <p className="text-[11px] leading-tight font-semibold">{o.label}</p>
            <p className="text-[9.5px] leading-tight text-white/60">{o.sub}</p>
          </div>
        </div>
      ))}
      <div aria-hidden className="absolute bottom-[6%] left-[5%] rounded-2xl border border-white/10 bg-[#0d1b2e]/85 p-3.5 shadow-2xl backdrop-blur">
        <p className="text-[11px] text-white/60">Engineering teams</p>
        <p className="text-sm font-semibold">India · USA · UK</p>
      </div>
      <div aria-hidden className="absolute top-[6%] right-[5%] hidden flex-wrap justify-end gap-1.5 sm:flex">
        {["AI", "Digital", "FinTech", "Web3", "Cloud"].map((d) => (
          <span key={d} className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10.5px] font-medium backdrop-blur">
            {d}
          </span>
        ))}
      </div>
    </figure>
  );
}
