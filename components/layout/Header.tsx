"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import type { NavItem, NavTab } from "@/data/navigation";
import type { NavLink } from "@/data/types";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { BookCallButton, openBookCall } from "@/components/leads/BookCall";

export const openSearch = () => window.dispatchEvent(new CustomEvent("shivacha:search"));

export function Header({ nav, contact }: { nav: NavItem[]; contact: { email: string; phone: string; phoneHref: string } }) {
  const [open, setOpen] = useState<string | null>(null);
  const [tab, setTab] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (React's recommended "adjust state during render" pattern).
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    // Lets floating widgets step aside while the mobile menu is open (see globals.css).
    if (mobile) document.documentElement.dataset.nav = "open";
    else delete document.documentElement.dataset.nav;
  }, [mobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const enter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (open !== label) setTab(0);
    setOpen(label);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  };
  const active = nav.find((n) => n.label === open);

  return (
    <header className="fixed inset-x-0 top-0 z-50" onMouseLeave={leave} style={{ ["--hdr-h" as string]: scrolled ? "56px" : "72px" }}>
      {/* Background lives on a sibling layer: backdrop-filter on <header> itself would trap the fixed mobile drawer. */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-x-0 top-0 h-[var(--hdr-h)] border-b transition-[height,background-color,border-color] duration-300 ease-out",
          scrolled || open || mobile ? "border-line bg-white/92 shadow-[0_12px_40px_-24px_rgb(11_20_36/0.35)] backdrop-blur-xl" : "border-line/60 bg-white/85 backdrop-blur-xl",
        )}
      />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-ink-950">
        Skip to content
      </a>
      <div className="container-x relative flex h-[var(--hdr-h)] items-center justify-between gap-6 transition-[height] duration-300 ease-out">
        <Link href="/" aria-label="Shivacha Technologies home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const isOpen = open === item.label;
              const current = pathname.startsWith(item.href);
              return (
                <li key={item.label} onMouseEnter={() => enter(item.label)}>
                  <Link
                    href={item.href}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? "mega-menu" : undefined}
                    onFocus={() => enter(item.label)}
                    className={cn(
                      "relative flex items-center gap-1.5 px-3.5 py-2 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 after:absolute after:inset-x-3.5 after:-bottom-px after:h-[2px] after:origin-left after:bg-brand-blue after:transition-transform after:duration-200",
                      isOpen || current ? "text-fg after:scale-x-100" : "text-muted after:scale-x-0 hover:text-fg",
                    )}
                  >
                    {item.label}
                    <ChevronDown className={cn("size-3.5 opacity-60 transition-transform duration-200", isOpen && "rotate-180")} aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            className="flex size-11 items-center justify-center text-muted transition-colors hover:text-fg"
            aria-label="Search the site (Ctrl+K)"
            title="Search (⌘K)"
          >
            <Search className="size-4" aria-hidden />
          </button>
          <span className="hidden items-center gap-4 text-[13px] font-medium text-muted 2xl:flex">
            <a href="tel:+918171133917" data-track="phone:header-in" className="hover:text-fg">Gurgaon <span className="font-semibold text-fg">+91 81711 33917</span></a>
            <a href="tel:+13348469075" data-track="phone:header-us" className="hover:text-fg">USA <span className="font-semibold text-fg">+1 (334) 846-9075</span></a>
          </span>
          <Link href="/contact" className="hidden px-2 text-[14px] font-medium text-muted transition-colors hover:text-fg lg:inline">
            Contact
          </Link>
          <Link href="/start-a-project" className="btn-primary hidden h-11 px-4 text-[13px] sm:inline-flex" data-track="cta:header-discuss-product">
            Start a Conversation
          </Link>
          <button
            type="button"
            className="flex size-11 items-center justify-center text-fg xl:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((m) => !m)}
          >
            {mobile ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Desktop mega menu */}
      {active && (
        <div id="mega-menu" className="absolute inset-x-0 top-[var(--hdr-h)] hidden xl:block" onMouseEnter={() => enter(active.label)}>
          <div className="animate-[menu-in_.2s_ease-out] border-b border-line bg-ink-900 shadow-[0_32px_64px_-40px_rgb(11_20_36/0.4)]">
            <div className="container-x">
              {active.tabs ? <TabbedPanel item={active} tab={tab} setTab={setTab} /> : <ColumnsPanel item={active} />}
              {active.footer && (
                <div className="flex items-center justify-between gap-6 border-t border-line py-4 text-sm">
                  <p className="text-muted">
                    {active.footer.text}{" "}
                    <Link href={active.footer.href} className="font-semibold text-brand-blue hover:underline">
                      {active.footer.label} →
                    </Link>
                  </p>
                  <Link
                    href="/book-a-meeting"
                    onClick={(e) => {
                      e.preventDefault();
                      openBookCall({ source: "mega_menu" });
                    }}
                    className="inline-flex items-center gap-1.5 font-medium text-fg hover:text-brand-blue"
                  >
                    Speak to a Solution Architect <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile navigation */}
      {mobile && <MobileMenu nav={nav} contact={contact} />}
    </header>
  );
}

/* ───────── Desktop panels ───────── */

function TabbedPanel({ item, tab, setTab }: { item: NavItem; tab: number; setTab: (i: number) => void }) {
  const tabs = item.tabs!;
  const cur = tabs[tab];
  return (
    <div className="grid grid-cols-[320px_1fr]">
      <ul className="border-r border-line py-8 pr-8" role="tablist" aria-label={`${item.label} categories`}>
        {tabs.map((x, i) => (
          <li key={x.label} role="presentation">
            <TabButton tab={x} index={i} active={i === tab} onSelect={() => setTab(i)} />
          </li>
        ))}
      </ul>
      <div className="py-8 pl-10" role="tabpanel">
        <div className="mb-6 flex items-start justify-between gap-6 border-b border-line pb-5">
          <div>
            <p className="label-tech">
              {cur.label === "Cybersecurity" ? "Security engineering" : cur.label === "Dedicated Teams" ? "Engagement" : `Shivacha ${cur.label === "Software" ? "Product Engineering" : cur.label}`}
            </p>
            <p className="mt-3 max-w-xl text-[26px] leading-tight font-medium tracking-[-0.025em] text-fg">{cur.description}</p>
          </div>
          <Link href={cur.href} className="group inline-flex shrink-0 items-center gap-1.5 border-b border-line-strong pb-0.5 text-sm font-medium text-fg transition-colors hover:border-fg">
            Overview <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className={cn("grid gap-x-8 gap-y-6", cur.columns.length >= 4 ? "grid-cols-4" : "grid-cols-3")}>
          {cur.columns.map((c) => (
            <div key={c.title}>
              <p className="label-tech mb-3">{c.title}</p>
              <ul className="space-y-0.5">
                {c.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="group flex items-baseline justify-between gap-3 border-t border-line py-2.5 text-[15px] text-muted transition-colors hover:text-fg">
                      <span className="transition-transform duration-200 group-hover:translate-x-1">{l.label}</span>
                      <ArrowRight className="size-3.5 shrink-0 text-brand-blue opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TabButton({ tab, index, active, onSelect }: { tab: NavTab; index: number; active: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      onClick={onSelect}
      className={cn(
        "group flex w-full items-baseline gap-4 border-t border-line py-3.5 text-left transition-colors duration-150",
        active ? "text-fg" : "text-muted hover:text-fg",
      )}
    >
      <span className={cn("text-xs font-semibold tracking-widest tabular-nums", active ? "text-brand-blue" : "text-dim")}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("block text-[17px] tracking-[-0.01em]", active ? "font-semibold" : "font-medium")}>{tab.label}</span>
        <span className="mt-0.5 block text-[13px] leading-snug text-dim">{tab.description}</span>
      </span>
      <ArrowRight className={cn("size-4 shrink-0 self-center text-brand-blue transition-all", active ? "opacity-100" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60")} />
    </button>
  );
}

function ColumnsPanel({ item }: { item: NavItem }) {
  const cols = item.columns ?? [];
  return (
    <div className={cn("grid", item.feature ? "grid-cols-[1fr_340px]" : "grid-cols-1")}>
      <div className={cn("grid gap-x-10 gap-y-8 py-9", cols.length >= 3 ? "grid-cols-3" : "grid-cols-2")}>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="label-tech mb-3">{c.title}</p>
            <ul>
              {c.links.map((l) => (
                <li key={l.href + l.label}>
                  <RichLink link={l} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {item.feature && (
        <div className="py-9 pl-2">
          <FeatureCard {...item.feature} />
        </div>
      )}
    </div>
  );
}

function RichLink({ link }: { link: NavLink }) {
  return (
    <Link href={link.href} className="group block border-t border-line py-3">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[15px] font-semibold tracking-[-0.01em] text-fg transition-transform duration-200 group-hover:translate-x-1">{link.label}</span>
        <ArrowRight className="size-3.5 shrink-0 text-brand-blue opacity-0 transition-opacity group-hover:opacity-100" />
      </span>
      {link.description && <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-dim">{link.description}</span>}
    </Link>
  );
}

function FeatureCard({ eyebrow, title, description, href, cta }: NonNullable<NavItem["feature"]>) {
  return (
    <Link href={href} data-theme="dark" className="band-brand group flex h-full min-h-[280px] flex-col p-7 text-fg">
      <span className="text-xs font-semibold tracking-[0.14em] text-brand-blue uppercase">{eyebrow}</span>
      <span className="mt-4 text-[26px] leading-tight font-medium tracking-[-0.025em]">{title}</span>
      <span className="mt-3 text-sm leading-relaxed text-muted">{description}</span>
      <span className="mt-auto inline-flex w-fit items-center gap-1.5 border-b border-white/60 pb-1 pt-8 text-sm font-semibold transition-transform group-hover:translate-x-0.5">
        {cta} <ArrowUpRight className="size-4" />
      </span>
    </Link>
  );
}

/* ───────── Mobile ───────── */

function MobileMenu({ nav, contact }: { nav: NavItem[]; contact: { email: string; phone: string; phoneHref: string } }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <div className="fixed inset-x-0 top-[var(--hdr-h)] bottom-0 animate-[menu-in_.18s_ease-out] overflow-y-auto border-t border-line bg-ink-950 xl:hidden">
      <nav aria-label="Mobile" className="container-x pt-3 pb-36">
        <ul>
          {nav.map((item) => {
            const isOpen = expanded === item.label;
            return (
              <li key={item.label} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpanded(isOpen ? null : item.label)}
                  className="flex w-full items-center justify-between py-5 text-left text-[22px] font-medium tracking-[-0.02em] text-fg"
                >
                  {item.label}
                  <span className={cn("flex size-7 items-center justify-center rounded-full border border-line transition-transform", isOpen && "rotate-180 bg-tint/[0.05]")}>
                    <ChevronDown className="size-4 text-muted" />
                  </span>
                </button>
                {isOpen && (
                  <div className="animate-[menu-in_.18s_ease-out] pb-5">
                    {item.tabs ? (
                      <ul>
                        {item.tabs.map((t, i) => (
                          <li key={t.label}>
                            <Link href={t.href} className="flex items-baseline gap-4 border-t border-line py-3.5">
                              <span className="text-xs font-semibold tracking-widest text-brand-blue tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-[17px] font-semibold text-fg">{t.label}</span>
                                <span className="mt-0.5 block text-[13px] leading-snug text-dim">{t.description}</span>
                              </span>
                              <ArrowRight className="size-4 shrink-0 self-center text-brand-blue" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="space-y-4">
                        {(item.columns ?? []).map((c) => (
                          <div key={c.title}>
                            <p className="mb-1 text-xs font-semibold text-dim">{c.title}</p>
                            <ul>
                              {c.links.map((l) => (
                                <li key={l.href + l.label}>
                                  <Link href={l.href} className="block border-t border-line py-3">
                                    <span className="flex items-baseline justify-between gap-3 text-[16px] font-medium text-fg">
                                      {l.label}
                                      <ArrowRight className="size-3.5 shrink-0 text-brand-blue" />
                                    </span>
                                    {l.description && <span className="mt-0.5 line-clamp-2 block text-[13px] leading-relaxed text-dim">{l.description}</span>}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                    <Link href={item.footer?.href ?? item.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                      {item.footer?.label ?? `${item.label} overview`} <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-8 grid gap-3">
          <Link href="/start-a-project" className="btn-primary">
            Start a Conversation
          </Link>
          <BookCallButton label="Book a Call" variant="secondary" source="mobile_menu" />
        </div>
        <div className="mt-8 space-y-1 text-sm text-muted">
          <a href={`mailto:${contact.email}`} className="block py-1 hover:text-fg">
            {contact.email}
          </a>
          <a href={contact.phoneHref} className="block py-1 hover:text-fg">
            {contact.phone}
          </a>
        </div>
      </nav>
    </div>
  );
}

