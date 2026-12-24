import { siteConfig } from "@/data/siteConfig";
import type { FAQ } from "@/data/types";

const abs = (path: string) => `${siteConfig.url}${path}`;

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  alternateName: "Shivacha",
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  logo: abs("/brand/shivacha-mark-512.png?v=5"),
  description: siteConfig.description,
  slogan: "Build. Customize. Launch. Scale.",
  foundingDate: siteConfig.founded,
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phone,
  sameAs: Object.values(siteConfig.social),
  founder: { "@type": "Person", name: "Chandrakant Singh", jobTitle: "CEO & Founder" },
  knowsAbout: ["Enterprise AI", "AI agents", "Enterprise software development", "Blockchain development", "RWA tokenization platforms", "FinTech development", "Digital banking", "White-label crypto exchange", "White-label crypto wallet", "Neobank + Card", "Branded card infrastructure", "RWA tokenization platforms", "Blockchain development", "Web3 development", "Smart contracts", "DeFi", "Tokenization", "Crypto exchange development", "Crypto wallets", "FinTech development", "Payments", "Digital banking", "Artificial intelligence", "AI agents", "SaaS development", "Mobile app development", "Web development", "Cloud engineering", "DevOps", "Cybersecurity"],
  areaServed: ["Worldwide", "United States", "United Kingdom", "India", "Europe", "Middle East", "Asia-Pacific"],
  address: siteConfig.offices.map((o) => ({
    "@type": "PostalAddress",
    streetAddress: o.street,
    addressLocality: o.city,
    addressRegion: o.region,
    postalCode: o.postalCode,
    addressCountry: o.countryCode,
  })),
  subOrganization: siteConfig.entities
    .filter((e) => e.name !== siteConfig.legalName)
    .map((e) => {
      const o = siteConfig.offices.find((x) => x.entity === e.name);
      return {
        "@type": "Organization",
        name: e.name,
        legalName: e.name,
        url: siteConfig.url,
        parentOrganization: { "@id": `${siteConfig.url}/#organization` },
        address: o ? { "@type": "PostalAddress", streetAddress: o.street, addressLocality: o.city, addressRegion: o.region, postalCode: o.postalCode, addressCountry: o.countryCode } : undefined,
        telephone: o?.phone || undefined,
      };
    }),
  contactPoint: siteConfig.enquiries.map((e) => ({
    "@type": "ContactPoint",
    contactType: e.label.replace(" enquiry", "").toLowerCase() === "general" ? "customer service" : e.label.replace(" enquiry", "").toLowerCase(),
    email: e.email,
    telephone: e.phone,
  })),
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.name,
  url: siteConfig.url,
  publisher: { "@id": `${siteConfig.url}/#organization` },
  inLanguage: "en",
});

export const breadcrumbSchema = (items: { name: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.href) })),
});

export const faqSchema = (faqs: FAQ[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceSchema = (s: { name: string; description: string; path: string; category?: string; offer?: { description: string; price: number; currency: string } }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  description: s.description,
  url: abs(s.path),
  serviceType: s.category ?? s.name,
  provider: { "@id": `${siteConfig.url}/#organization` },
  areaServed: "Worldwide",
  ...(s.offer
    ? {
        offers: {
          "@type": "Offer",
          description: s.offer.description,
          price: s.offer.price,
          priceCurrency: s.offer.currency,
          url: abs(s.path),
          availability: "https://schema.org/InStock",
        },
      }
    : {}),
});

export const productSchema = (p: { name: string; alternateName?: string; description: string; path: string; category: string }) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: p.name,
  ...(p.alternateName && p.alternateName !== p.name ? { alternateName: p.alternateName } : {}),
  description: p.description,
  url: abs(p.path),
  applicationCategory: "BusinessApplication",
  applicationSubCategory: p.category,
  operatingSystem: "Web, iOS, Android",
  publisher: { "@id": `${siteConfig.url}/#organization` },
});

export const articleSchema = (a: { title: string; description: string; path: string; date: string; author: string }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: a.title,
  description: a.description,
  url: abs(a.path),
  datePublished: a.date,
  dateModified: a.date,
  author: { "@type": "Organization", name: a.author },
  publisher: { "@id": `${siteConfig.url}/#organization` },
  mainEntityOfPage: abs(a.path),
});

export const webPageSchema = (p: { type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage"; name: string; description: string; path: string }) => ({
  "@context": "https://schema.org",
  "@type": p.type ?? "WebPage",
  name: p.name,
  description: p.description,
  url: abs(p.path),
  isPartOf: { "@id": `${siteConfig.url}/#website` },
  about: { "@id": `${siteConfig.url}/#organization` },
});
