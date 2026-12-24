import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/cn";

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lede,
  children,
  aside,
  accent = "#0195ff",
  footer,
}: {
  crumbs: Crumb[];
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  accent?: string;
  /** Optional strip rendered under the hero (e.g. quick facts). */
  footer?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden pt-24 pb-9 sm:pt-28 sm:pb-10 lg:pt-32 lg:pb-12">
      <div aria-hidden className="grid-bg grid-fade pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-[0.07]"
        style={{ background: `radial-gradient(50% 70% at 80% 0%, ${accent}, transparent 70%)` }}
      />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <div className={cn("grid gap-8 lg:gap-12", !!aside && "lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center")}>
          <div>
            {eyebrow && <div className="mb-4">{eyebrow}</div>}
            <h1 className="h-page text-fg">{title}</h1>
            {lede && <p className="lede mt-4 max-w-2xl">{lede}</p>}
            {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside && <div className="relative min-w-0">{aside}</div>}
        </div>
        {footer && <div className="mt-8">{footer}</div>}
      </div>
    </header>
  );
}

/** Horizontal strip of key facts shown under a hero. */
export function FactStrip({ items }: { items: { icon: ReactNode; label: string; value: ReactNode }[] }) {
  return (
    <ul className="grid overflow-hidden rounded-2xl border border-line bg-ink-900 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-3 border-line p-4 sm:p-5 not-last:border-b sm:not-last:border-r lg:not-last:border-b-0">
          <span className="icon-tile size-10">{it.icon}</span>
          <div className="min-w-0">
            <p className="text-xs text-dim">{it.label}</p>
            <p className="mt-0.5 text-sm leading-snug font-semibold text-balance break-words text-fg">{it.value}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
