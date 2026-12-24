import Image from "next/image";
import type { PreviewKind } from "@/data/types";
import { cn } from "@/lib/cn";

/**
 * Institutional product screen per product — ChainUp-style platform image,
 * not a stock photo and not a flat mockup. Dark terminal window with sidebar,
 * live data panels and depth; every product renders its own screen (exchange:
 * candles + order book with depth, banking: phone + branded card + ledger,
 * RWA: asset register + valuation, AI: agents + approval workflow, rest:
 * operations console from that product's own modules).
 *
 * The whole screen scales like an image: font sizes are in container-query
 * units (cqw), so it stays sharp and proportioned from a 320px card to a
 * 900px hero. Shivacha main logo (no slogan, v5) sits in the sidebar.
 * Sample data is labelled.
 */
export interface PlatformArtProduct {
  slug: string;
  name: string;
  preview: PreviewKind;
  category?: string;
  modules?: string[];
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  return h;
}
const rnd = (seed: number, i: number) => (((seed >>> (i % 24)) + i * 37) % 100 + 100) % 100;

const BLUE = "#0195ff";
const GREEN = "#16c784";
const RED = "#ea3943";

/* cqw type scale — designed on an 800px canvas, scales with the card */
const t = {
  micro: "text-[min(1.35cqw,11px)] leading-[1.2]",
  small: "text-[min(1.6cqw,13px)] leading-[1.2]",
  body: "text-[min(1.85cqw,15px)] leading-[1.2]",
  title: "text-[min(2.5cqw,20px)] leading-[1.15]",
  big: "text-[min(4.2cqw,34px)] leading-[1.1]",
};
const panel =
  "rounded-[1.6cqw] border border-white/10 bg-white/[0.045] shadow-[inset_0_1px_0_rgb(255_255_255/0.07),0_18px_36px_-24px_rgb(0_0_0/0.8)]";
const label = cn(t.micro, "font-semibold tracking-[0.14em] text-[#8fb3d9] uppercase");
const pill = cn(t.micro, "rounded-full px-[1.1cqw] py-[0.45cqw] font-bold whitespace-nowrap");

function Logo() {
  return (
    <span className="flex items-center rounded-[1cqw] bg-white px-[1.4cqw] py-[0.8cqw] shadow-[0_10px_24px_-12px_rgb(0_0_0/0.7)]">
      <Image
        src="/brand/shivacha-logo-dark.svg?v=5"
        alt="Shivacha"
        width={150}
        height={40}
        unoptimized
        className="h-[min(2.9cqw,23px)] w-auto"
      />
    </span>
  );
}

function Chart({ seed, candles, tone = BLUE }: { seed: number; candles?: boolean; tone?: string }) {
  const pts = Array.from({ length: 22 }, (_, i) => 18 + (rnd(seed, i) % 58) + i * 0.7);
  if (candles)
    return (
      <svg viewBox="0 0 440 150" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id={`g${seed % 997}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={BLUE} stopOpacity="0.35" />
            <stop offset="100%" stopColor={BLUE} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 60, 90, 120].map((y) => (
          <line key={y} x1="0" x2="440" y1={y} y2={y} stroke="rgba(143,179,217,0.16)" strokeDasharray="3 5" />
        ))}
        <path
          d={`${pts.map((v, i) => `${i === 0 ? "M" : "L"}${(i * 440) / 21},${150 - v}`).join(" ")} L440,150 L0,150 Z`}
          fill={`url(#g${seed % 997})`}
        />
        {pts.map((v, i) => {
          const up = rnd(seed, i + 20) % 3 !== 0;
          const x = i * 20 + 5;
          const h = 12 + (rnd(seed, i + 40) % 16);
          return (
            <g key={i}>
              <line x1={x + 5} x2={x + 5} y1={150 - v - h / 2 - 7} y2={150 - v + h / 2 + 7} stroke={up ? GREEN : RED} strokeWidth="1.4" />
              <rect x={x} y={150 - v - h / 2} width="10" height={h} rx="2" fill={up ? GREEN : RED} />
            </g>
          );
        })}
      </svg>
    );
  const d = pts.map((v, i) => `${i === 0 ? "M" : "L"}${(i * 440) / 21},${150 - v}`).join(" ");
  return (
    <svg viewBox="0 0 440 150" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id={`g${seed % 997}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tone} stopOpacity="0.4" />
          <stop offset="100%" stopColor={tone} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[30, 60, 90, 120].map((y) => (
        <line key={y} x1="0" x2="440" y1={y} y2={y} stroke="rgba(143,179,217,0.16)" strokeDasharray="3 5" />
      ))}
      <path d={`${d} L440,150 L0,150 Z`} fill={`url(#g${seed % 997})`} />
      <path d={d} fill="none" stroke={tone} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="436" cy={150 - pts[21]} r="5" fill={tone} stroke="#071426" strokeWidth="2.5" />
    </svg>
  );
}

function Kpi({ k, v, d }: { k: string; v: string; d: string }) {
  return (
    <div className={cn(panel, "min-w-0 px-[1.7cqw] py-[1.15cqw]")}>
      <p className={cn(label, "truncate")}>{k}</p>
      <p className={cn(t.title, "mt-[0.4cqw] truncate font-extrabold tracking-tight text-white")}>{v}</p>
      <p className={cn(t.micro, "font-bold text-[#16c784]")}>{d}</p>
    </div>
  );
}

function ExchangeBody({ seed, mods }: { seed: number; mods: string[] }) {
  const asks: [string, string, number][] = [["97,545", "0.420", 38], ["97,510", "1.105", 72], ["97,475", "0.680", 52], ["97,440", "2.310", 96]];
  const bids: [string, string, number][] = [["97,380", "0.880", 60], ["97,345", "1.540", 84], ["97,310", "0.350", 30], ["97,275", "2.020", 92]];
  const book = (rows: [string, string, number][], color: string) =>
    rows.map(([p, a, w]) => (
      <div key={p} className={cn(t.small, "relative flex items-center justify-between px-[1cqw] py-[0.55cqw] font-mono")}>
        <span aria-hidden className="absolute inset-y-[2px] right-0 rounded-sm" style={{ width: `${w}%`, background: color, opacity: 0.14 }} />
        <span className="relative font-bold" style={{ color }}>{p}</span>
        <span className="relative text-[#c7d9ee]">{a}</span>
      </div>
    ));
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-[1.6cqw]">
      <div className="grid grid-cols-3 gap-[1.6cqw]">
        <Kpi k="24h volume" v="$48.2M" d="▲ 12.4% today" />
        <Kpi k="Open orders" v="18,406" d="▲ Matching live" />
        <Kpi k={mods[0] ?? "Liquidity"} v="Deep" d="▲ Multi-venue" />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1.9fr_1fr] gap-[1.6cqw]">
        <div className={cn(panel, "flex min-w-0 flex-col p-[2cqw]")}>
          <div className="flex flex-wrap items-baseline gap-x-[1.6cqw]">
            <p className={cn(t.body, "font-extrabold text-white")}>BTC / USD</p>
            <p className={cn(t.title, "font-extrabold tracking-tight text-white")}>97,412.50</p>
            <p className={cn(t.small, "font-bold text-[#16c784]")}>+2.4%</p>
            <span className={cn(pill, "ml-auto bg-[#0195ff]/15 text-[#5db9ff]")}>Spot · Perpetuals</span>
          </div>
          <div className="relative mt-[1cqw] min-h-0 flex-1 overflow-hidden">
            <Chart seed={seed} candles />
          </div>
          <div className="mt-[1.2cqw] grid grid-cols-2 gap-[1.4cqw]">
            <span className={cn(t.body, "rounded-[1.2cqw] bg-[#16c784] py-[1.1cqw] text-center font-extrabold text-[#04150d] shadow-[0_14px_28px_-14px_rgb(22_199_132/0.9)]")}>Buy BTC</span>
            <span className={cn(t.body, "rounded-[1.2cqw] bg-[#ea3943] py-[1.1cqw] text-center font-extrabold text-white shadow-[0_14px_28px_-14px_rgb(234_57_67/0.9)]")}>Sell BTC</span>
          </div>
        </div>
        <div className={cn(panel, "flex min-w-0 flex-col p-[1.8cqw]")}>
          <p className={label}>Order book</p>
          <div className="mt-[0.8cqw]">{book(asks, RED)}</div>
          <p className={cn(t.body, "border-y border-white/10 py-[0.7cqw] text-center font-mono font-extrabold text-white")}>97,412.50</p>
          <div>{book(bids, GREEN)}</div>
          <p className={cn(t.micro, "mt-auto truncate pt-[1cqw] text-[#8fb3d9]")}>{mods.slice(1, 3).join(" · ") || "Wallets · Risk · Admin console"}</p>
        </div>
      </div>
    </div>
  );
}

function BankingBody({ seed, mods, kind }: { seed: number; mods: string[]; kind?: string }) {
  const payments = kind === "payments";
  const tx: [string, string, string][] = payments
    ? [
        ["Payout settled · USDC", "Today 09:41", "−$12,400"],
        ["Settlement received", "Today 08:15", "+$48,900"],
        ["Treasury rebalance", "Yesterday", "$25,000"],
        ["Payout settled · USDT", "Yesterday", "−$8,250"],
      ]
    : [
        ["Card payment · Visa", "Today 09:41", "−$42.18"],
        ["Transfer received · SEPA", "Today 08:15", "+$500.00"],
        ["Stablecoin top-up", "Yesterday", "+$300.00"],
        ["Bill payment", "Yesterday", "−$86.00"],
      ];
  return (
    <div className="grid min-h-0 flex-1 grid-cols-[1.55fr_1fr] gap-[2cqw]">
      <div className="flex min-w-0 flex-col gap-[1.6cqw]">
        <div className="grid grid-cols-3 gap-[1.6cqw]">
          <Kpi k={payments ? "Settlement volume" : "Total balance"} v={payments ? "$2.41M" : "$128.4K"} d="▲ 8.1% this month" />
          <Kpi k={payments ? "Payouts settled" : "Active cards"} v={payments ? "18,240" : "24,806"} d={payments ? "▲ Settled live" : "▲ Issued live"} />
          <Kpi k={mods[0] ?? "Payments"} v="99.98%" d="▲ Success rate" />
        </div>
        <div className={cn(panel, "flex min-h-0 flex-1 flex-col p-[2cqw]")}>
          <div className="flex items-center justify-between">
            <p className={cn(t.body, "font-extrabold text-white")}>Ledger activity</p>
            <span className={cn(pill, "bg-[#16c784]/15 text-[#3ddc97]")}>Settled</span>
          </div>
          <div className="relative mt-[0.6cqw] min-h-0 flex-1 overflow-hidden">
            <Chart seed={seed} />
          </div>
          <div>
            {tx.slice(0, 3).map(([a, b, c]) => (
              <div key={a} className="flex items-center justify-between gap-[1.5cqw] border-t border-white/[0.07] py-[0.7cqw]">
                <span className="min-w-0">
                  <span className={cn(t.small, "block truncate font-semibold text-[#e6f0fb]")}>{a}</span>
                  <span className={cn(t.micro, "text-[#8fb3d9]")}>{b}</span>
                </span>
                <span className={cn(t.body, "font-extrabold whitespace-nowrap", c.startsWith("+") ? "text-[#16c784]" : "text-white")}>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Phone — the customer app, floating over the console */}
      <div className="relative mx-auto w-full max-w-[86%] self-stretch">
        <div className="flex h-full flex-col rounded-[3.4cqw] border border-white/20 bg-[#0a1830] p-[1.1cqw] shadow-[0_44px_80px_-32px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.25)]">
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[2.7cqw] bg-gradient-to-b from-[#0d2142] to-[#071426] p-[1.8cqw]">
            <div className="flex items-center justify-between">
              <Image src="/brand/shivacha-mark.svg?v=5" alt="" width={28} height={28} unoptimized className="h-[min(3.4cqw,27px)] w-auto" />
              <span className={cn(pill, "bg-white/10 text-[#c7d9ee]")}>Live</span>
            </div>
            <p className={cn(label, "mt-[1.6cqw]")}>Balance</p>
            <p className={cn(t.big, "font-extrabold tracking-tight text-white")}>${(24180 + (seed % 900)).toLocaleString()}.40</p>
            <div className="relative mt-[1.6cqw] overflow-hidden rounded-[2cqw] bg-gradient-to-br from-[#0195ff] via-[#0073cc] to-[#062a52] p-[2cqw] shadow-[0_26px_44px_-20px_rgb(1_149_255/0.85)]">
              <div aria-hidden className="absolute -top-[6cqw] -right-[4cqw] size-[14cqw] rounded-full bg-white/20 blur-xl" />
              <p className={cn(t.micro, "relative font-extrabold tracking-[0.22em] text-white")}>SHIVACHA</p>
              <p className={cn(t.body, "relative mt-[2.4cqw] font-mono tracking-[0.18em] text-white")}>•••• 4821</p>
              <p className={cn(t.micro, "relative mt-[1cqw] flex justify-between text-white/85")}>
                <span>{payments ? "Stablecoin account" : "Virtual card"}</span>
                <span className="font-bold">Active</span>
              </p>
            </div>
            <div className="mt-[1.6cqw] grid grid-cols-3 gap-[1.2cqw] text-center">
              {(payments ? ["Send", "Receive", "Settle"] : ["Send", "Top up", "Cards"]).map((a) => (
                <span key={a} className={cn(t.small, "rounded-[1.4cqw] bg-white/[0.08] py-[1.1cqw] font-bold text-[#e6f0fb] ring-1 ring-white/10")}>{a}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AssetBody({ seed, mods }: { seed: number; mods: string[] }) {
  const assets: [string, string, string, string][] = [
    ["Prime Real Estate", "Tokenized · fractional", "$1.20M", "/photos/real-estate.webp"],
    ["Trade Finance", "Issued · audited", "$850K", "/photos/city-aerial.webp"],
    ["Fund Units", "Distributing yield", "$2.40M", "/photos/analytics-team.webp"],
  ];
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-[1.6cqw]">
      <div className="grid grid-cols-3 gap-[1.6cqw]">
        <Kpi k="Assets tokenized" v="$4.45M" d="▲ 18.2% this quarter" />
        <Kpi k="Eligible investors" v="3,284" d="▲ KYC verified" />
        <Kpi k={mods[0] ?? "Compliance"} v="Enforced" d="▲ On-chain rules" />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1.5fr_1fr] gap-[1.6cqw]">
        <div className="flex min-w-0 flex-col gap-[1.1cqw]">
          {assets.map(([a, b, v, photo]) => (
            <div key={a} className={cn(panel, "relative flex min-h-0 flex-1 items-center gap-[1.8cqw] overflow-hidden p-[1.2cqw]")}>
              <Image src={photo} alt="" width={320} height={200} unoptimized loading="lazy" className="absolute inset-y-[1.2cqw] left-[1.2cqw] w-[24%] rounded-[1.2cqw] object-cover" />
              <span className="ml-[27%] min-w-0 flex-1">
                <span className={cn(t.body, "block truncate font-extrabold text-white")}>{a}</span>
                <span className={cn(t.small, "block truncate text-[#8fb3d9]")}>{b}</span>
              </span>
              <span className={cn(t.title, "font-extrabold whitespace-nowrap text-white")}>{v}</span>
            </div>
          ))}
        </div>
        <div className={cn(panel, "flex min-w-0 flex-col p-[2cqw]")}>
          <p className={label}>Portfolio value</p>
          <p className={cn(t.big, "mt-[0.4cqw] font-extrabold tracking-tight text-white")}>${(4.45 + (seed % 40) / 100).toFixed(2)}M</p>
          <div className="relative mt-[1cqw] min-h-0 flex-1 overflow-hidden">
            <Chart seed={seed} />
          </div>
        </div>
      </div>
    </div>
  );
}

function AiBody({ mods }: { mods: string[] }) {
  const agents: [string, string, string, boolean][] = [
    ["Sales Agent", "Following up 42 leads · drafts ready", "Working", false],
    ["Support Agent", "Resolving tickets · 98% within SLA", "Working", false],
    ["Ops Agent", "Board report drafted · evidence attached", "Approval", true],
  ];
  const steps = (mods.length ? mods : ["Classify", "Extract", "Verify", "Approve"]).slice(0, 4);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-[1.6cqw]">
      <div className="grid grid-cols-3 gap-[1.6cqw]">
        <Kpi k="Tasks completed" v="12,480" d="▲ This month" />
        <Kpi k="Hours returned" v="1,920" d="▲ To your team" />
        <Kpi k="Approvals" v="100%" d="▲ Human governed" />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1.45fr_1fr] gap-[1.6cqw]">
        <div className="flex min-w-0 flex-col gap-[1.6cqw]">
          {agents.map(([a, b, s, warn], i) => (
            <div key={a} className={cn(panel, "flex min-h-0 flex-1 items-center gap-[2cqw] p-[1.9cqw]")}>
              <span
                className={cn(t.body, "flex size-[6.2cqw] max-h-14 max-w-14 shrink-0 items-center justify-center rounded-full font-extrabold text-white shadow-[0_16px_30px_-14px_rgb(1_149_255/0.9)]")}
                style={{ background: `linear-gradient(135deg, ${BLUE}, #062a52)`, opacity: 1 - i * 0.16 }}
              >
                {a.split(" ").map((w) => w[0]).join("")}
              </span>
              <span className="ml-[27%] min-w-0 flex-1">
                <span className={cn(t.body, "block truncate font-extrabold text-white")}>{a}</span>
                <span className={cn(t.small, "block truncate text-[#8fb3d9]")}>{b}</span>
              </span>
              <span className={cn(pill, warn ? "bg-[#ffb020]/15 text-[#ffb020]" : "bg-[#16c784]/15 text-[#3ddc97]")}>{s}</span>
            </div>
          ))}
        </div>
        <div className={cn(panel, "flex min-w-0 flex-col p-[2cqw]")}>
          <p className={label}>Governed workflow</p>
          <ol className="mt-[1.6cqw] space-y-[1.7cqw]">
            {steps.map((m, i) => (
              <li key={`${m}-${i}`} className="flex items-center gap-[1.6cqw]">
                <span
                  className={cn(t.small, "flex size-[3.6cqw] max-h-8 max-w-8 shrink-0 items-center justify-center rounded-full font-extrabold text-white")}
                  style={{ background: i < 3 ? BLUE : "rgba(255,255,255,0.16)" }}
                >
                  {i + 1}
                </span>
                <span className={cn(t.body, "truncate font-semibold text-[#e6f0fb]")}>{m}</span>
                {i < 3 && <span className={cn(t.small, "ml-auto font-bold text-[#16c784]")}>Done</span>}
              </li>
            ))}
          </ol>
          <p className={cn(t.small, "mt-auto rounded-[1.2cqw] bg-[#0195ff]/12 px-[1.6cqw] py-[1.3cqw] font-bold text-[#5db9ff]")}>
            Human approval · full audit trail
          </p>
        </div>
      </div>
    </div>
  );
}

function ConsoleBody({ seed, mods }: { seed: number; mods: string[] }) {
  const kpis = mods.slice(0, 3);
  while (kpis.length < 3) kpis.push(["Overview", "Activity", "Reports"][kpis.length]);
  const rows = mods.slice(3, 7);
  while (rows.length < 4) rows.push(["Access control", "Audit log", "Integrations", "Monitoring"][rows.length]);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-[1.6cqw]">
      <div className="grid grid-cols-3 gap-[1.6cqw]">
        {kpis.map((m, i) => (
          <Kpi key={`${m}-${i}`} k={m} v={["Live", "On track", "Ready"][i]} d={`▲ ${(3 + ((seed >>> i) % 9))}.${(seed >>> (i + 3)) % 10}% this week`} />
        ))}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1.6fr_1fr] gap-[1.6cqw]">
        <div className={cn(panel, "flex min-w-0 flex-col p-[2cqw]")}>
          <div className="flex items-center justify-between">
            <p className={cn(t.body, "font-extrabold text-white")}>Operations</p>
            <span className={cn(pill, "bg-[#0195ff]/15 text-[#5db9ff]")}>Real-time</span>
          </div>
          <div className="relative mt-[1cqw] min-h-0 flex-1 overflow-hidden">
            <Chart seed={seed} />
          </div>
        </div>
        <div className={cn(panel, "flex min-w-0 flex-col p-[2cqw]")}>
          <p className={label}>Modules</p>
          <div className="mt-[0.6cqw]">
            {rows.map((m) => (
              <div key={m} className="flex items-center justify-between gap-[1.2cqw] border-b border-white/[0.07] py-[1.15cqw] last:border-0">
                <span className={cn(t.small, "truncate font-semibold text-[#e6f0fb]")}>{m}</span>
                <span className={cn(pill, "bg-[#16c784]/15 text-[#3ddc97]")}>Active</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductPlatformArt({
  product,
  className,
  compact,
}: {
  product: PlatformArtProduct;
  className?: string;
  compact?: boolean;
}) {
  const seed = hash(product.slug);
  const mods = (product.modules ?? []).filter(Boolean);
  const kind = product.preview;
  const body =
    kind === "exchange" || kind === "brokerage" || kind === "defi" ? (
      <ExchangeBody seed={seed} mods={mods} />
    ) : kind === "banking" || kind === "cards" || kind === "wallet" || kind === "payments" || kind === "lending" ? (
      <BankingBody seed={seed} mods={mods} kind={kind} />
    ) : kind === "tokenization" || kind === "dao" || kind === "explorer" ? (
      <AssetBody seed={seed} mods={mods} />
    ) : kind === "ai-agent" || kind === "ai-chat" ? (
      <AiBody mods={mods} />
    ) : (
      <ConsoleBody seed={seed} mods={mods} />
    );

  const nav = ["Overview", ...(mods.length ? mods : ["Operations", "Reports", "Settings"])].slice(0, 5);

  return (
    <figure
      aria-label={`${product.name} platform interface`}
      style={{ containerType: "inline-size" }}
      className={cn(
        "relative isolate flex aspect-[4/3] w-full flex-col overflow-hidden rounded-[3cqw] bg-[#050f22] p-[2cqw] shadow-[0_48px_96px_-40px_rgb(2_24_54/0.75)] ring-1 ring-[#12325e]",
        className,
      )}
    >
      {/* ambient glow + grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_18%_0%,rgb(1_149_255/0.32),transparent_60%),radial-gradient(55%_50%_at_95%_100%,rgb(1_149_255/0.18),transparent_60%)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgb(143_179_217/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(143_179_217/0.07)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(80%_80%_at_50%_20%,black,transparent)]"
      />
      <div className="relative flex min-h-0 flex-1 overflow-hidden rounded-[2.2cqw] border border-white/12 bg-[#071426]/92 shadow-[0_36px_72px_-36px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.1)] backdrop-blur">
        {/* Sidebar */}
        <aside className="flex w-[24%] shrink-0 flex-col gap-[1.8cqw] border-r border-white/[0.08] bg-white/[0.03] p-[2.2cqw]">
          <Logo />
          <nav className="mt-[0.6cqw] space-y-[0.7cqw]">
            {nav.map((n, i) => (
              <p
                key={`${n}-${i}`}
                className={cn(
                  t.small,
                  "truncate rounded-[1.1cqw] px-[1.4cqw] py-[1cqw] font-semibold",
                  i === 0 ? "bg-[#0195ff] text-white shadow-[0_14px_28px_-14px_rgb(1_149_255/0.95)]" : "text-[#a9c4e2]",
                )}
              >
                {n}
              </p>
            ))}
          </nav>
          <div className="mt-auto rounded-[1.4cqw] border border-white/10 bg-white/[0.045] p-[1.6cqw]">
            <p className={label}>Status</p>
            <p className={cn(t.small, "mt-[0.5cqw] flex items-center gap-[0.9cqw] font-extrabold text-white")}>
              <span className="size-[1.1cqw] max-h-2.5 max-w-2.5 rounded-full bg-[#16c784] shadow-[0_0_12px_rgb(22_199_132/0.9)]" />
              Production live
            </p>
          </div>
        </aside>
        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col p-[2.4cqw]">
          <div className="mb-[1.4cqw] flex items-center gap-[1.6cqw]">
            <span className="flex shrink-0 gap-[0.7cqw]" aria-hidden>
              {["#ea3943", "#ffb020", "#16c784"].map((c) => (
                <span key={c} className="size-[1.3cqw] max-h-3 max-w-3 rounded-full" style={{ background: c }} />
              ))}
            </span>
            <p className={cn(t.small, "min-w-0 flex-1 truncate rounded-full bg-white/[0.06] px-[1.8cqw] py-[0.8cqw] font-mono text-[#a9c4e2] ring-1 ring-white/[0.08]")}>
              app.shivacha.com/{product.slug}
            </p>
            {!compact && product.category && (
              <span className={cn(pill, "hidden shrink-0 bg-white/[0.07] text-[#c7d9ee] ring-1 ring-white/10 sm:block")}>{product.category}</span>
            )}
          </div>
          <p className={cn(t.title, "mb-[1.2cqw] truncate font-extrabold tracking-tight text-white")}>{product.name}</p>
          {body}
        </div>
      </div>
      <figcaption className={cn(t.micro, "relative pt-[1cqw] text-right font-medium text-[#7d9cc2]")}>
        Illustrative interface · sample data
      </figcaption>
    </figure>
  );
}
