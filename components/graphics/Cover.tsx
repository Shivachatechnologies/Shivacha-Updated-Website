import { BookOpen, Bot, Cloud, Code2, Coins, Blocks, Landmark, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

const map: Record<string, { icon: LucideIcon; from: string; to: string; accent: string; dark?: boolean }> = {
  ai: { icon: Bot, from: "#0b1230", to: "#1d2a6b", accent: "#8b93ff", dark: true },
  digital: { icon: Code2, from: "#eef4ff", to: "#dceaff", accent: "#0173cc" },
  "software-engineering": { icon: Code2, from: "#eef4ff", to: "#dceaff", accent: "#0173cc" },
  product: { icon: Code2, from: "#eef4ff", to: "#dceaff", accent: "#0173cc" },
  startups: { icon: Code2, from: "#eef4ff", to: "#dceaff", accent: "#0173cc" },
  fintech: { icon: Landmark, from: "#e9fbf6", to: "#d9ecff", accent: "#0aa58c" },
  web3: { icon: Blocks, from: "#e9f6ff", to: "#e4e7ff", accent: "#0899c4" },
  blockchain: { icon: Coins, from: "#e9f6ff", to: "#e4e7ff", accent: "#0899c4" },
  cloud: { icon: Cloud, from: "#ecf4ff", to: "#dfe9ff", accent: "#2f7fe0" },
  cybersecurity: { icon: ShieldCheck, from: "#e9efff", to: "#dceaff", accent: "#3b5bdb" },
  security: { icon: ShieldCheck, from: "#e9efff", to: "#dceaff", accent: "#3b5bdb" },
  "digital-transformation": { icon: Sparkles, from: "#eef1ff", to: "#dff4fb", accent: "#5b6ee1" },
  enterprise: { icon: Sparkles, from: "#eef1ff", to: "#dff4fb", accent: "#5b6ee1" },
  guide: { icon: BookOpen, from: "#eaf7f4", to: "#dcebff", accent: "#0aa58c" },
};

/**
 * Cover art for articles, resources and case studies.
 * Premium editorial graphic drawn in code — fine grid, orbit arcs and a system
 * node graph. No raster renders, no stock or AI-generated imagery, zero image weight.
 */
export function Cover({ kind, label, className }: { kind: string; label?: string; className?: string }) {
  const m = map[kind] ?? { icon: Sparkles, from: "#eef1ff", to: "#dff4fb", accent: "#5b6ee1" };
  const I = m.icon;
  const line = m.dark ? "rgb(255 255 255 / 0.14)" : "rgb(11 20 36 / 0.10)";
  return (
    <div className={cn("relative isolate flex aspect-[16/9] items-end overflow-hidden rounded-xl p-4", className)} style={{ background: `linear-gradient(135deg, ${m.from}, ${m.to})` }} aria-hidden>
      {/* fine grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(115deg, transparent 8%, black 55%)",
          WebkitMaskImage: "linear-gradient(115deg, transparent 8%, black 55%)",
        }}
      />
      {/* orbit arcs + node graph */}
      <svg viewBox="0 0 320 180" className="absolute inset-y-0 right-0 h-full w-[72%]" preserveAspectRatio="xMaxYMid slice" fill="none">
        <circle cx="252" cy="90" r="34" stroke={m.accent} strokeOpacity="0.55" strokeWidth="1" />
        <circle cx="252" cy="90" r="58" stroke={m.accent} strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx="252" cy="90" r="84" stroke={m.accent} strokeOpacity="0.18" strokeWidth="1" />
        <path d="M70 148 L150 104 L205 122 L252 90 L300 44" stroke={m.accent} strokeOpacity="0.7" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M96 44 L168 66 L252 90" stroke={m.accent} strokeOpacity="0.35" strokeWidth="1" />
        {[
          [70, 148],
          [150, 104],
          [205, 122],
          [300, 44],
          [96, 44],
          [168, 66],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill={m.dark ? "#0b1230" : "#ffffff"} stroke={m.accent} strokeWidth="1.6" />
        ))}
        <circle cx="252" cy="90" r="5" fill={m.accent} />
        <circle cx="252" cy="90" r="10" fill={m.accent} fillOpacity="0.18" />
      </svg>
      {/* soft light */}
      <div className="absolute -top-16 right-6 size-44 rounded-full blur-3xl" style={{ background: `${m.accent}33` }} />
      <span
        className={cn(
          "relative flex size-10 items-center justify-center rounded-xl shadow-sm ring-1",
          m.dark ? "bg-white/10 text-white ring-white/20 backdrop-blur" : "bg-white/85 ring-black/5",
        )}
        style={m.dark ? undefined : { color: m.accent }}
      >
        <I className="size-5" strokeWidth={1.8} />
      </span>
      {label && (
        <span className={cn("relative ml-3 rounded-full px-2.5 py-1 text-xs font-semibold", m.dark ? "bg-white/10 text-white/90 backdrop-blur" : "bg-white/75 text-[#0b1424]")}>
          {label}
        </span>
      )}
    </div>
  );
}
