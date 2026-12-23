/** Digits-only WhatsApp number from an env override, falling back to the confirmed default. */
function waNumber(env: string | undefined, fallback: string) {
  const d = (env ?? "").replace(/\D/g, "");
  return d.length >= 8 && d.length <= 15 ? d : fallback;
}
function waDisplay(env: string | undefined, fallback: string) {
  const d = (env ?? "").replace(/\D/g, "");
  return d.length >= 8 && d.length <= 15 ? `+${d}` : fallback;
}

export const siteConfig = {
  name: "Shivacha Technologies",
  shortName: "Shivacha",
  /** Parent company (India). Use `name` ("Shivacha Technologies") everywhere else. */
  legalName: "Shivacha Technologies Solution Private Limited",
  /** Legal entities by country. */
  entities: [
    { name: "Shivacha Technologies Solution Private Limited", country: "India", countryCode: "IN" },
    { name: "Shivacha Technologies LLC", country: "United States", countryCode: "US" },
    { name: "Shivacha Technologies Limited", country: "United Kingdom", countryCode: "GB" },
  ],
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://shivacha.com").replace(/\/$/, ""),
  tagline: "Build. Customize. Launch. Scale.",
  description:
    "Shivacha is a global enterprise technology company across three divisions — Enterprise AI, FinTech and Blockchain — building and operating AI systems, digital banking and card platforms, and tokenization infrastructure for enterprises and institutions.",
  shortDescription: "Enterprise AI. FinTech. Blockchain.",
  founded: "2024",
  contact: {
    email: "info@shivacha.com",
    phone: "+91 81711 33917",
    phoneHref: "tel:+918171133917",
    get whatsapp() {
      return `https://wa.me/${siteConfig.whatsappLines[0].number}`;
    },
  },
  /** Single source of WhatsApp numbers for the whole site. Each can be overridden with an env var (digits only). */
  whatsappLines: [
    { id: "in", country: "India", countryCode: "IN", number: waNumber(process.env.NEXT_PUBLIC_WHATSAPP_SALES_NUMBER, "918171133917"), display: waDisplay(process.env.NEXT_PUBLIC_WHATSAPP_SALES_NUMBER, "+91 81711 33917") },
    { id: "us", country: "USA", countryCode: "US", number: waNumber(process.env.NEXT_PUBLIC_WHATSAPP_US_NUMBER, "13348469075"), display: waDisplay(process.env.NEXT_PUBLIC_WHATSAPP_US_NUMBER, "+1 (334) 846-9075") },
    { id: "uk", country: "UK", countryCode: "GB", number: waNumber(process.env.NEXT_PUBLIC_WHATSAPP_UK_NUMBER, "447446971836"), display: waDisplay(process.env.NEXT_PUBLIC_WHATSAPP_UK_NUMBER, "+44 7446 971836") },
  ],
  /** Enquiry desks shown in the footer and on the contact page. */
  enquiries: [
    { id: "sales", label: "Sales enquiry", description: "Projects, products and partnerships", email: "sales@shivacha.com", phone: "+91 81711 33917", phoneHref: "tel:+918171133917" },
    { id: "hr", label: "HR enquiry", description: "Careers and hiring", email: "career@shivacha.com", phone: "+91 81711 33917", phoneHref: "tel:+918171133917" },
    { id: "general", label: "General enquiry", description: "Everything else", email: "info@shivacha.com", phone: "+91 81711 33917", phoneHref: "tel:+918171133917" },
  ],
  /**
   * Offices confirmed by Shivacha. `market` links an office to its market page.
   */
  offices: [
    {
      city: "Gurugram",
      label: "Gurgaon",
      country: "India",
      countryCode: "IN",
      entity: "Shivacha Technologies Solution Private Limited",
      timeZone: "Asia/Kolkata",
      lines: ["8th Floor, Tower-B4, Spaze Itech Park", "Sector-49, Gurgaon", "Haryana 122018"],
      region: "Haryana",
      postalCode: "122018",
      street: "8th Floor, Tower-B4, Spaze Itech Park, Sector-49",
      phone: "+91 81711 33917",
      phoneHref: "tel:+918171133917",
      headquarters: true,
      market: undefined,
    },
    {
      city: "Dallas",
      label: "Dallas, Texas",
      country: "United States",
      countryCode: "US",
      entity: "Shivacha Technologies LLC",
      timeZone: "America/Chicago",
      lines: ["3699 McKinney Ave", "Dallas, Texas 75204"],
      region: "TX",
      postalCode: "75204",
      street: "3699 McKinney Ave",
      phone: "+1 (334) 846-9075",
      phoneHref: "tel:+13348469075",
      headquarters: false,
      market: "usa",
    },
    {
      city: "London",
      label: "London",
      country: "United Kingdom",
      countryCode: "GB",
      entity: "Shivacha Technologies Limited",
      timeZone: "Europe/London",
      lines: ["71-75 Shelton Street", "London WC2H 9JQ", "United Kingdom"],
      region: undefined,
      postalCode: "WC2H 9JQ",
      street: "71-75 Shelton Street",
      phone: "+44 7446 971836",
      phoneHref: "tel:+447446971836",
      headquarters: false,
      market: "uk",
    },
  ],
  /** Registered office from public company records. */
  registeredOffice: {
    lines: ["Gurugram, Haryana", "India"],
    country: "India",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/shivachatech",
    instagram: "https://www.instagram.com/shivachatech",
    x: "https://x.com/shivachatech",
    facebook: "https://www.facebook.com/shivachatech",
    youtube: "https://www.youtube.com/@shivachatech",
    threads: "https://www.threads.net/@shivachatech",
  },
  delivery: "Remote-first global delivery across North America, Europe, the Middle East, Africa and Asia-Pacific time zones.",
  /**
   * Trust signals. Leave arrays empty until each item is verified and approved for publication.
   * Components render these sections only when entries exist.
   */
  trust: {
    clientLogos: [] as { name: string; logo: string }[],
    testimonials: [] as { quote: string; name: string; role: string; company: string }[],
    certifications: [] as string[],
    awards: [] as string[],
    metrics: [] as { value: string; label: string }[],
  },
} as const;

export type SiteConfig = typeof siteConfig;
