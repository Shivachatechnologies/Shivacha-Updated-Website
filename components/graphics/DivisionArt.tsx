import Image from "next/image";
import type { DivisionId } from "@/data/types";
import { cn } from "@/lib/cn";
import { DashboardPreview } from "@/components/visuals/DashboardPreview";

/**
 * Division hero visuals: real photography (Pexels, see public/photos/CREDITS.md),
 * no AI-generated imagery. Digital-asset pages show the product interface itself.
 */
const photos: Record<string, { src: string; alt: string }> = {
  ai: { src: "/photos/developers.webp", alt: "Engineers building enterprise AI software" },
  digital: { src: "/photos/engineer-code.webp", alt: "Engineer writing production software" },
  fintech: { src: "/photos/card-payment.webp", alt: "Customer paying with a branded bank card" },
  web3: { src: "/photos/trading-screens.webp", alt: "Digital asset markets on trading screens" },
  "digital-assets": { src: "/photos/trading-desk.webp", alt: "Trader monitoring digital asset markets" },
  cloud: { src: "/photos/developers-review.webp", alt: "Cloud engineers reviewing a platform together" },
  product: { src: "/photos/team-meeting.webp", alt: "Product team planning a platform launch" },
};

export function DivisionArt({
  division,
  topic,
  className,
  label,
  priority,
}: {
  division: DivisionId | "product";
  topic?: string;
  className?: string;
  label?: string;
  priority?: boolean;
}) {
  // Digital asset pages show the product itself: a trading or wallet interface.
  if (division === "digital-assets" && !/custody|policy|compliance|screening|travel rule|monitoring|analytics/i.test(topic ?? "")) {
    const wallet = /wallet/i.test(topic ?? "");
    return <DashboardPreview kind={wallet ? "wallet" : "exchange"} name={wallet ? "White-Label Crypto Wallet" : "White-Label Crypto Exchange"} className={className} />;
  }
  const photo = photos[division] ?? photos.product;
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
        src="/photos/skyline-night.webp"
        alt="City skyline at night"
        fill
        sizes="(max-width: 1024px) 100vw, 640px"
        className="object-cover"
        priority={priority}
        loading={priority ? undefined : "lazy"}
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050c18]/70 via-transparent to-[#050c18]/25" />
      <svg aria-hidden viewBox="0 0 512 384" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="none">
        <path d="M87 131 Q170 40 251 84" stroke="#5cc8ff" strokeOpacity="0.8" strokeWidth="1.4" />
        <path d="M251 84 Q340 44 425 142" stroke="#5cc8ff" strokeOpacity="0.8" strokeWidth="1.4" />
        <path d="M87 131 Q256 216 425 142" stroke="#5cc8ff" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 6" />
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
