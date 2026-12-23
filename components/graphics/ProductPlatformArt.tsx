import Image from "next/image";
import type { PreviewKind } from "@/data/types";
import { cn } from "@/lib/cn";

/**
 * Real platform interface per product — ChainUp-style product screen, not a
 * stock photo. Every product renders its own screen: exchange gets candles +
 * order book, neobank/card/wallet gets phone + card + transactions, RWA gets
 * asset + investors, AI gets agents + workflow, the rest get a dashboard
 * built from that product's own modules. Shivacha logo sits in the top bar
 * of the screen itself. Sample data is labelled.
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
const rnd = (seed: number, i: number) => ((seed >> (i % 24)) + i * 37) % 100;

const ACCENTS = ["#0195ff", "#0073cc", "#00a3a3", "#5b5bd6", "#0e9f6e", "#e07a1f"];

function Logo() {
  return <Image src="/brand/shivacha-logo-dark.svg" alt="Shivacha" width={92} height={15} unoptimized className="h-[13px] w-auto shrink-0 sm:h-[15px]" />;
}

function Chart({ seed, accent, candles }: { seed: number; accent: string; candles?: boolean }) {
  const pts = Array.from({ length: 14 }, (_, i) => 22 + (rnd(seed, i) % 48));
  if (candles)
    return (
      <svg viewBox="0 0 280 96" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
        {[24, 48, 72].map((y) => <line key={y} x1="0" x2="280" y1={y} y2={y} stroke="#e6edf5" />)}
        {pts.map((v, i) => {
          const up = rnd(seed, i + 20) % 3 !== 0;
          const x = i * 20 + 6;
          return (
            <g key={i}>
              <line x1={x + 5} x2={x + 5} y1={96 - v - 12} y2={96 - v + 16} stroke={up ? "#0e9f6e" : "#e5484d"} strokeWidth="1.2" />
              <rect x={x} y={96 - v - 5} width="10" height="14" rx="1.5" fill={up ? "#0e9f6e" : "#e5484d"} />
            </g>
          );
        })}
      </svg>
    );
  const d = pts.map((v, i) => `${i === 0 ? "M" : "L"}${(i * 280) / 13},${96 - v}`).join(" ");
  return (
    <svg viewBox="0 0 280 96" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
      {[24, 48, 72].map((y) => <line key={y} x1="0" x2="280" y1={y} y2={y} stroke="#e6edf5" />)}
      <path d={`${d} L280,96 L0,96 Z`} fill={accent} opacity="0.12" />
      <path d={d} fill="none" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="280" cy={96 - pts[13]} r="3.5" fill={accent} />
    </svg>
  );
}

const pill = "rounded-full px-2 py-0.5 text-[9px] font-semibold";
const panel = "rounded-xl border border-[#e3ebf4] bg-white";
const label = "text-[9px] font-semibold tracking-[0.08em] text-[#7a8aa0] uppercase";
const row = "flex items-center justify-between gap-2 border-b border-[#eef3f8] py-[5px] last:border-0 text-[10.5px]";

function ExchangeBody({ seed, accent, mods }: { seed: number; accent: string; mods: string[] }) {
  const asks = [0.42, 1.105, 0.68, 2.31];
  const bids = [0.88, 1.54, 0.35, 2.02];
  return (
    <div className="grid h-full grid-cols-[1.65fr_1fr] gap-2.5">
      <div className={cn(panel, "flex min-w-0 flex-col p-2.5")}>
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-bold text-[#0b1b2e]">BTC / USD <span className="ml-1 font-semibold text-[#0e9f6e]">+2.4%</span></p>
          <span className={cn(pill, "bg-[#e8f6ff] text-[#0073cc]")}>Spot · Live</span>
        </div>
        <div className="mt-1.5 min-h-0 flex-1"><Chart seed={seed} accent={accent} candles /></div>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          <span className="rounded-lg bg-[#0e9f6e] py-1.5 text-center text-[11px] font-bold text-white">Buy BTC</span>
          <span className="rounded-lg bg-[#e5484d] py-1.5 text-center text-[11px] font-bold text-white">Sell BTC</span>
        </div>
      </div>
      <div className={cn(panel, "min-w-0 p-2.5")}>
        <p className={label}>Order book</p>
        <div className="mt-1">
          {asks.map((a, i) => (
            <div key={`a${i}`} className={row}><span className="font-semibold text-[#e5484d]">{(97400 + i * 35).toLocaleString()}</span><span className="text-[#5b6b80]">{a.toFixed(3)}</span></div>
          ))}
          <p className="py-1 text-[11px] font-bold text-[#0b1b2e]">97,412.50</p>
          {bids.map((b, i) => (
            <div key={`b${i}`} className={row}><span className="font-semibold text-[#0e9f6e]">{(97380 - i * 35).toLocaleString()}</span><span className="text-[#5b6b80]">{b.toFixed(3)}</span></div>
          ))}
        </div>
        <p className={cn(label, "mt-2")}>{mods[0] ?? "Matching engine"}</p>
        <p className="mt-0.5 truncate text-[10.5px] text-[#5b6b80]">{mods[1] ?? "Wallets · Liquidity · Admin"}</p>
      </div>
    </div>
  );
}

function BankingBody({ seed, accent, mods, name }: { seed: number; accent: string; mods: string[]; name: string }) {
  const tx = [["Card payment", "−$42.18"], ["Transfer received", "+$500.00"], ["Stablecoin top-up", "+$300.00"], ["Bill payment", "−$86.00"]];
  return (
    <div className="grid h-full grid-cols-[0.92fr_1.35fr] gap-2.5">
      <div className="mx-auto flex w-full max-w-[150px] flex-col rounded-[20px] border border-[#dbe6f2] bg-[#0b1b2e] p-2 shadow-[0_18px_36px_-18px_rgb(4_30_60/0.55)]">
        <div className="flex flex-1 flex-col rounded-[15px] bg-white p-2.5">
          <p className={label}>Balance</p>
          <p className="mt-0.5 text-[17px] leading-none font-extrabold tracking-tight text-[#0b1b2e]">${(24180 + (seed % 900)).toLocaleString()}.40</p>
          <div className="mt-2.5 rounded-xl p-2.5 text-white" style={{ background: `linear-gradient(130deg, ${accent}, #0b1b2e)` }}>
            <p className="text-[8.5px] font-bold tracking-[0.14em]">SHIVACHA</p>
            <p className="mt-3 font-mono text-[10px] tracking-widest">•••• 4821</p>
            <p className="mt-1 flex justify-between text-[8px] opacity-80"><span>Virtual card</span><span>Active</span></p>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1 text-center text-[8.5px] font-semibold text-[#35506e]">
            {["Send", "Top up", "Cards"].map((a) => <span key={a} className="rounded-lg bg-[#eef5fc] py-1.5">{a}</span>)}
          </div>
          <p className="mt-auto truncate pt-2 text-[8.5px] text-[#7a8aa0]">{name}</p>
        </div>
      </div>
      <div className={cn(panel, "min-w-0 p-2.5")}>
        <div className="flex items-center justify-between"><p className="text-[12px] font-bold text-[#0b1b2e]">Activity</p><span className={cn(pill, "bg-[#e6f7ef] text-[#0e7a54]")}>Settled</span></div>
        <div className="mt-1">{tx.map(([t, a]) => <div key={t} className={row}><span className="truncate text-[#24384f]">{t}</span><span className={cn("font-bold", a.startsWith("+") ? "text-[#0e9f6e]" : "text-[#0b1b2e]")}>{a}</span></div>)}</div>
        <p className={cn(label, "mt-2.5")}>Operations console</p>
        <div className="mt-1.5 flex flex-wrap gap-1">{mods.slice(0, 4).map((m) => <span key={m} className="max-w-full truncate rounded-md bg-[#eef5fc] px-1.5 py-1 text-[9px] font-semibold text-[#35506e]">{m}</span>)}</div>
      </div>
    </div>
  );
}

function AssetBody({ seed, accent, mods }: { seed: number; accent: string; mods: string[] }) {
  const assets = [["Prime Real Estate", "Tokenized", "$1.2M"], ["Trade Finance", "Issued", "$850K"], ["Fund Units", "Distributing", "$2.4M"]];
  return (
    <div className="grid h-full grid-cols-[1.35fr_1fr] gap-2.5">
      <div className="flex min-w-0 flex-col gap-2">
        {assets.map(([t, s, v], i) => (
          <div key={t} className={cn(panel, "flex flex-1 items-center gap-2.5 p-2.5")}>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg text-[13px] font-extrabold text-white" style={{ background: `linear-gradient(135deg, ${accent}, #0b1b2e)`, opacity: 1 - i * 0.18 }}>{t[0]}</span>
            <span className="min-w-0 flex-1"><span className="block truncate text-[11.5px] font-bold text-[#0b1b2e]">{t}</span><span className="text-[9.5px] text-[#7a8aa0]">{s} · eligible investors</span></span>
            <span className="text-[11.5px] font-extrabold text-[#0b1b2e]">{v}</span>
          </div>
        ))}
      </div>
      <div className={cn(panel, "flex min-w-0 flex-col p-2.5")}>
        <p className={label}>Asset value</p>
        <p className="mt-0.5 text-[15px] font-extrabold text-[#0b1b2e]">${(4.45 + (seed % 40) / 100).toFixed(2)}M</p>
        <div className="mt-1 min-h-0 flex-1"><Chart seed={seed} accent={accent} /></div>
        <p className="mt-1 truncate text-[10px] text-[#5b6b80]">{mods[0] ?? "Issuance"} · {mods[1] ?? "Compliance"}</p>
      </div>
    </div>
  );
}

function AiBody({ accent, mods }: { accent: string; mods: string[] }) {
  const agents = [["Sales Agent", "Following up leads"], ["Support Agent", "Resolving tickets"], ["Ops Agent", "Preparing report"]];
  return (
    <div className="grid h-full grid-cols-[1.25fr_1fr] gap-2.5">
      <div className="flex min-w-0 flex-col gap-2">
        {agents.map(([t, s], i) => (
          <div key={t} className={cn(panel, "flex flex-1 items-center gap-2.5 p-2.5")}>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white" style={{ background: accent, opacity: 1 - i * 0.2 }}>{t.split(" ").map((w) => w[0]).join("")}</span>
            <span className="min-w-0 flex-1"><span className="block truncate text-[11.5px] font-bold text-[#0b1b2e]">{t}</span><span className="block truncate text-[9.5px] text-[#7a8aa0]">{s}</span></span>
            <span className={cn(pill, i === 2 ? "bg-[#fff3e0] text-[#9a5b00]" : "bg-[#e6f7ef] text-[#0e7a54]")}>{i === 2 ? "Approval" : "Working"}</span>
          </div>
        ))}
      </div>
      <div className={cn(panel, "flex min-w-0 flex-col p-2.5")}>
        <p className={label}>Workflow</p>
        <ol className="mt-1.5 space-y-1.5">
          {(mods.length ? mods.slice(0, 4) : ["Classify", "Extract", "Check", "Approve"]).map((m, i) => (
            <li key={m} className="flex items-center gap-2 text-[10.5px] text-[#24384f]">
              <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white" style={{ background: i < 3 ? accent : "#c4d3e4" }}>{i + 1}</span>
              <span className="truncate">{m}</span>
            </li>
          ))}
        </ol>
        <p className="mt-auto rounded-lg bg-[#eef5fc] px-2 py-1.5 text-[9.5px] font-semibold text-[#35506e]">Human approval · full audit trail</p>
      </div>
    </div>
  );
}

function DashboardBody({ seed, accent, mods }: { seed: number; accent: string; mods: string[] }) {
  const kpis = mods.slice(0, 3);
  while (kpis.length < 3) kpis.push(["Overview", "Activity", "Reports"][kpis.length]);
  return (
    <div className="flex h-full min-w-0 flex-col gap-2.5">
      <div className="grid grid-cols-3 gap-2">
        {kpis.map((m, i) => (
          <div key={`${m}-${i}`} className={cn(panel, "min-w-0 p-2.5")}>
            <p className={cn(label, "truncate")}>{m}</p>
            <p className="mt-1 truncate text-[14px] font-extrabold text-[#0b1b2e]">{["Live", "On track", "Ready"][i]}</p>
            <p className="text-[9px] font-semibold" style={{ color: accent }}>▲ {(3 + ((seed >> i) % 9))}.{(seed >> (i + 3)) % 10}%</p>
          </div>
        ))}
      </div>
      <div className={cn(panel, "min-h-0 flex-1 p-2.5")}><Chart seed={seed} accent={accent} /></div>
      <div className={cn(panel, "px-2.5 py-1")}>
        {mods.slice(3, 6).map((m) => <div key={m} className={row}><span className="truncate text-[#24384f]">{m}</span><span className={cn(pill, "bg-[#e6f7ef] text-[#0e7a54]")}>Active</span></div>)}
      </div>
    </div>
  );
}

export function ProductPlatformArt({ product, className, compact }: { product: PlatformArtProduct; className?: string; compact?: boolean }) {
  const seed = hash(product.slug);
  const accent = ACCENTS[seed % ACCENTS.length];
  const mods = (product.modules ?? []).filter(Boolean);
  const kind = product.preview;
  const body =
    kind === "exchange" || kind === "brokerage" || kind === "defi" ? <ExchangeBody seed={seed} accent={accent} mods={mods} />
    : kind === "banking" || kind === "cards" || kind === "wallet" || kind === "payments" || kind === "lending" ? <BankingBody seed={seed} accent={accent} mods={mods} name={product.name} />
    : kind === "tokenization" || kind === "dao" || kind === "explorer" ? <AssetBody seed={seed} accent={accent} mods={mods} />
    : kind === "ai-agent" || kind === "ai-chat" ? <AiBody accent={accent} mods={mods} />
    : <DashboardBody seed={seed} accent={accent} mods={mods} />;

  return (
    <figure
      aria-label={`${product.name} platform interface`}
      className={cn("relative isolate flex aspect-[4/3] w-full flex-col overflow-hidden rounded-[24px] border border-[#dbe6f2] bg-gradient-to-br from-[#eef6ff] via-white to-[#e8f6ff] p-2.5 shadow-[0_36px_80px_-36px_rgb(1_60_120/0.45)] sm:p-3", className)}
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-[#dbe6f2] bg-[#f7fafd] shadow-[0_18px_40px_-24px_rgb(4_30_60/0.4)]">
        <div className="flex items-center gap-2.5 border-b border-[#e3ebf4] bg-white px-3 py-2">
          <Logo />
          <span className="h-3.5 w-px bg-[#dbe6f2]" aria-hidden />
          <span className="min-w-0 flex-1 truncate text-[11px] font-bold text-[#0b1b2e]">{product.name}</span>
          {!compact && product.category && <span className={cn(pill, "hidden shrink-0 bg-[#e8f6ff] text-[#0073cc] sm:block")}>{product.category}</span>}
          <span className="flex shrink-0 items-center gap-1 text-[9px] font-semibold text-[#0e7a54]"><span className="size-1.5 rounded-full bg-[#0e9f6e]" />Live</span>
        </div>
        <div className="min-h-0 flex-1 p-2.5">{body}</div>
      </div>
      <figcaption className="pt-1.5 text-right text-[8.5px] font-medium text-[#7a8aa0]">Illustrative interface · sample data</figcaption>
    </figure>
  );
}
