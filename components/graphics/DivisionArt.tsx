import type { DivisionId } from "@/data/types";
import { cn } from "@/lib/cn";
import { SystemVisual, pickSystemVisual } from "@/components/visuals/SystemVisuals";
import { DashboardPreview } from "@/components/visuals/DashboardPreview";

/**
 * Division hero visuals (code-drawn system views, see components/visuals/SystemVisuals)
 * and the office network panel. No raster renders, no stock or AI-generated imagery.
 */

/**
 * Hero visual for a division / topic: a system view that explains the kind of platform being built
 * (agent workflow, payment flow, contract pipeline, cloud topology, security controls, product release).
 */
export function DivisionArt({ division, topic, className }: { division: DivisionId | "product"; topic?: string; className?: string; label?: string; priority?: boolean }) {
  // Digital asset pages show the product itself: a trading or wallet interface.
  if (division === "digital-assets" && !/custody|policy|compliance|screening|travel rule|monitoring|analytics/i.test(topic ?? "")) {
    const wallet = /wallet/i.test(topic ?? "");
    return <DashboardPreview kind={wallet ? "wallet" : "exchange"} name={wallet ? "White-Label Crypto Wallet" : "White-Label Crypto Exchange"} className={className} />;
  }
  return <SystemVisual kind={pickSystemVisual(division, topic)} className={className} />;
}

/** Home / company hero: office network panel drawn in code — three offices, one engineering organisation. */
export function GlobeHero({ className }: { className?: string; priority?: boolean }) {
  const offices = [
    { label: "Dallas", sub: "USA", x: 88, y: 128 },
    { label: "London", sub: "UK", x: 252, y: 84 },
    { label: "Gurgaon", sub: "India · HQ", x: 424, y: 140 },
  ];
  return (
    <figure
      aria-label="Shivacha offices in Dallas, London and Gurgaon"
      className={cn(
        "relative isolate aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#050c18] text-white shadow-[0_40px_100px_-40px_rgb(1_40_90/0.6)]",
        className,
      )}
    >
      {/* fine grid + light */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(rgb(255 255 255 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.05) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage: "radial-gradient(90% 90% at 50% 42%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(90% 90% at 50% 42%, black 30%, transparent 100%)",
        }}
      />
      <div aria-hidden className="absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-[#0195ff]/20 blur-3xl" />
      {/* network arcs */}
      <svg aria-hidden viewBox="0 0 512 384" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="xMidYMid slice">
        <path d="M88 128 Q170 40 252 84" stroke="#5cc8ff" strokeOpacity="0.65" strokeWidth="1.4" />
        <path d="M252 84 Q340 44 424 140" stroke="#5cc8ff" strokeOpacity="0.65" strokeWidth="1.4" />
        <path d="M88 128 Q256 216 424 140" stroke="#5cc8ff" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 6" />
        {offices.map((o) => (
          <g key={o.label}>
            <circle cx={o.x} cy={o.y} r="16" fill="#0195ff" fillOpacity="0.16" />
            <circle cx={o.x} cy={o.y} r="5" fill="#5cc8ff" />
            <circle cx={o.x} cy={o.y} r="2" fill="#ffffff" />
          </g>
        ))}
      </svg>
      {offices.map((o) => (
        <div
          key={o.label}
          aria-hidden
          className="absolute -translate-x-1/2"
          style={{ left: `${(o.x / 512) * 100}%`, top: `calc(${(o.y / 384) * 100}% + 18px)` }}
        >
          <div className="rounded-xl border border-white/15 bg-[#0d1b2e]/85 px-2.5 py-1.5 text-center shadow-xl backdrop-blur">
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
