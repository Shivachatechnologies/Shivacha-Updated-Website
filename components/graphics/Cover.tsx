import Image from "next/image";
import { BookOpen, Bot, Cloud, Code2, Coins, Blocks, Landmark, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Cover art for articles, resources and case studies.
 * Real photography (Pexels, see public/photos/CREDITS.md) — no AI-generated
 * imagery. Light WebP, lazy-loaded through next/image.
 */
const map: Record<string, { icon: LucideIcon; photo: string; alt: string }> = {
  ai: { icon: Bot, photo: "/photos/developers.webp", alt: "Engineers building AI software" },
  digital: { icon: Code2, photo: "/photos/engineer-code.webp", alt: "Engineer writing production code" },
  "software-engineering": { icon: Code2, photo: "/photos/engineer-code.webp", alt: "Engineer writing production code" },
  product: { icon: Code2, photo: "/photos/developers-review.webp", alt: "Product team reviewing a build together" },
  startups: { icon: Code2, photo: "/photos/team-office.webp", alt: "Startup team working in a modern office" },
  fintech: { icon: Landmark, photo: "/photos/card-payment.webp", alt: "Customer paying with a bank card" },
  web3: { icon: Blocks, photo: "/photos/trading-screens.webp", alt: "Digital asset markets on trading screens" },
  blockchain: { icon: Coins, photo: "/photos/trading-screens.webp", alt: "Digital asset markets on trading screens" },
  "digital-assets": { icon: Coins, photo: "/photos/trading-desk.webp", alt: "Trader monitoring digital asset markets" },
  cloud: { icon: Cloud, photo: "/photos/developers-review.webp", alt: "Cloud engineers reviewing a system together" },
  cybersecurity: { icon: ShieldCheck, photo: "/photos/engineer-code.webp", alt: "Security engineer at work" },
  security: { icon: ShieldCheck, photo: "/photos/engineer-code.webp", alt: "Security engineer at work" },
  "digital-transformation": { icon: Sparkles, photo: "/photos/team-meeting.webp", alt: "Leadership team planning a digital programme" },
  enterprise: { icon: Sparkles, photo: "/photos/team-meeting.webp", alt: "Enterprise team in a planning meeting" },
  guide: { icon: BookOpen, photo: "/photos/team-office.webp", alt: "Team working through a guide together" },
};

export function Cover({ kind, label, className }: { kind: string; label?: string; className?: string }) {
  const m = map[kind] ?? { icon: Sparkles, photo: "/photos/team-office.webp", alt: "Shivacha engineering team at work" };
  const I = m.icon;
  return (
    <div className={cn("relative isolate flex aspect-[16/9] items-end overflow-hidden rounded-xl p-4", className)}>
      <Image
        src={m.photo}
        alt={m.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        loading="lazy"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050c18]/70 via-[#050c18]/10 to-transparent" />
      <span className="relative flex size-10 items-center justify-center rounded-xl bg-white/15 text-white shadow-sm ring-1 ring-white/25 backdrop-blur">
        <I className="size-5" strokeWidth={1.8} />
      </span>
      {label && (
        <span className="relative ml-3 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          {label}
        </span>
      )}
    </div>
  );
}
