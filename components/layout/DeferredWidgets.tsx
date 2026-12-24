"use client";

import dynamic from "next/dynamic";

/**
 * Interaction-only widgets (search palette, exit-intent prompt, floating
 * Talk button, Calendly modal host) and invisible analytics/tracking.
 * Split out of the initial bundle so first paint/hydration does not pay for
 * code that only runs on click, Cmd-K, exit intent or after consent.
 * They still load immediately after hydration, just not render-blocking —
 * nothing is removed, the Talk button and modals appear as before.
 */
const CommandPalette = dynamic(
  () => import("./CommandPalette").then((m) => m.CommandPalette),
  { ssr: false },
);
const ExitIntent = dynamic(
  () => import("@/components/leads/ExitIntent").then((m) => m.ExitIntent),
  { ssr: false },
);
const TalkToShivacha = dynamic(
  () => import("@/components/leads/TalkToShivacha").then((m) => m.TalkToShivacha),
  { ssr: false },
);
const CalendlyModalHost = dynamic(
  () => import("@/components/leads/BookCall").then((m) => m.CalendlyModalHost),
  { ssr: false },
);
const Analytics = dynamic(
  () => import("./Analytics").then((m) => m.Analytics),
  { ssr: false },
);
const VisitorTracker = dynamic(
  () => import("./VisitorTracker").then((m) => m.VisitorTracker),
  { ssr: false },
);

export function DeferredWidgets() {
  return (
    <>
      <CommandPalette />
      <ExitIntent />
      <TalkToShivacha />
      <CalendlyModalHost />
      <Analytics />
      <VisitorTracker />
    </>
  );
}
