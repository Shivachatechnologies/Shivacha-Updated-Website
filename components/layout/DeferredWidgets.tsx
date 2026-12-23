"use client";

import dynamic from "next/dynamic";

/**
 * Hidden, interaction-only widgets (search palette, exit-intent prompt).
 * Split out of the initial bundle so first paint/hydration does not pay for
 * code that only runs on Cmd-K / search click or after 20s + exit intent.
 * They still load immediately after hydration, just not render-blocking.
 */
const CommandPalette = dynamic(
  () => import("./CommandPalette").then((m) => m.CommandPalette),
  { ssr: false },
);
const ExitIntent = dynamic(
  () => import("@/components/leads/ExitIntent").then((m) => m.ExitIntent),
  { ssr: false },
);

export function DeferredWidgets() {
  return (
    <>
      <CommandPalette />
      <ExitIntent />
    </>
  );
}
