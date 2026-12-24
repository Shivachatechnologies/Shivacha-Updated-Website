import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

interface MetaInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noindex?: boolean;
  publishedTime?: string;
  keywords?: string[];
}

/** Trim a meta description to search-result length (~158 chars) at a word boundary. */
function trimDescription(description: string): string {
  const clean = description.replace(/\s+/g, " ").trim();
  if (clean.length <= 158) return clean;
  const cut = clean.slice(0, 158);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 100 ? cut.slice(0, lastSpace) : cut).replace(/[,;:—-]$/, "")}…`;
}

/** Build unique, complete metadata for a page: title, description, canonical, Open Graph and Twitter. */
export function buildMetadata({ title, description, path, type = "website", noindex, publishedTime, keywords }: MetaInput): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const desc = trimDescription(description);
  // Avoid "Contact Shivacha | Shivacha": only append the brand when the title lacks it.
  const socialTitle = title.toLowerCase().includes(siteConfig.shortName.toLowerCase()) ? title : `${title} | ${siteConfig.shortName}`;
  const ogImage = { url: `${siteConfig.url}/opengraph-image`, width: 1200, height: 630, alt: `${siteConfig.name} | Global Enterprise Technology Company` };
  return {
    title: { absolute: socialTitle },
    description: desc,
    keywords,
    alternates: { canonical: url, languages: { en: url, "x-default": url } },
    openGraph: {
      title: socialTitle,
      description: desc,
      url,
      siteName: siteConfig.name,
      type,
      locale: "en_US",
      images: [ogImage],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", site: "@shivachatech", creator: "@shivachatech", title: socialTitle, description: desc, images: [ogImage.url] },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  };
}
