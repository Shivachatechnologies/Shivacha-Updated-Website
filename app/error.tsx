"use client";

import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

/** Branded error page: a failure should still give the visitor a way to reach us. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-start justify-center px-6 py-24">
      <p className="text-sm font-semibold tracking-wide text-[#0073cc] uppercase">Something went wrong</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">This page could not load.</h1>
      <p className="mt-4 max-w-xl text-base opacity-80">
        Please try again. If it keeps happening, message us on WhatsApp or email {siteConfig.contact.email} and we will reply within one business day.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn-primary h-11 px-5">
          Try again
        </button>
        <a href={siteConfig.contact.whatsapp} target="_blank" rel="noreferrer" className="btn-secondary h-11 px-5">
          WhatsApp us
        </a>
        <Link href="/contact" className="btn-secondary h-11 px-5">
          Contact
        </Link>
      </div>
    </main>
  );
}
