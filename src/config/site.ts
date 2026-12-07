/**
 * Central business configuration for SCENT 24/7.
 *
 * Every business detail lives here. Change a value once and it updates
 * across the whole site (header, footer, contact page, WhatsApp links,
 * metadata and structured data).
 *
 * Do NOT add details here that the owner has not confirmed.
 */
export const siteConfig = {
  name: "SCENT 24/7",
  /** Canonical origin. No trailing slash. */
  domain: "https://scent24-7.com",
  currency: "PKR",
  locale: "en-PK",
  country: "PK",
  defaultLanguage: "en",

  /** International format for wa.me links: digits only, no +, spaces or dashes. */
  whatsappNumber: "923187661533",
  /** Human-readable format shown on the page. */
  whatsappDisplayNumber: "+92 318 7661533",

  /** Optional contact email. Leave null until the owner confirms one. */
  email: null as string | null,

  /**
   * Confirmed social profiles only. Empty links are never rendered.
   * Example: { label: "Instagram", url: "https://instagram.com/yourhandle" }
   */
  social: [] as { label: string; url: string }[],

  /** Logo file in /public. Set to null to use the text wordmark. */
  logo: null as { src: string; width: number; height: number } | null,

  /** Default social share image (1200×630). Replace with a branded image later. */
  defaultOgImage: "/images/brand/og-default.png",

  /** Maximum quantity a customer can request per WhatsApp enquiry. */
  maxOrderQuantity: 20,

  /**
   * DRAFT (needs owner approval): product-type disclosure shown on product
   * pages and in the footer. The owner confirmed the range is
   * "inspired-by" impressions, not original designer products.
   */
  inspiredByDisclaimer:
    "SCENT 24/7 fragrances are our own interpretations inspired by well-known scents. We are not affiliated with, endorsed by, or connected to the original fragrance houses. Their names are used only to describe the scent profile.",

  /**
   * Set to true only after the owner has approved the About, Shipping &
   * Returns and Privacy pages. While false, those pages show a draft notice.
   */
  policiesApproved: false,
} as const;

export const whatsappBaseUrl = `https://wa.me/${siteConfig.whatsappNumber}`;

/** Build an absolute canonical URL from a path such as "/perfumes/". */
export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.domain).toString();
}
