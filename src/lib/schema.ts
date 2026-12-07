/**
 * JSON-LD builders. Only verified facts are included: no address, email,
 * logo, social profiles, ratings or availability unless supplied in config/data.
 */
import { siteConfig, absoluteUrl } from "../config/site.ts";
import type { PerfumeProduct } from "../data/types.ts";
import { getOrderableVariants, productPath } from "./catalogue.ts";

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.domain}/#website`,
    name: siteConfig.name,
    url: `${siteConfig.domain}/`,
    inLanguage: "en-PK",
    publisher: { "@id": `${siteConfig.domain}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${siteConfig.domain}/perfumes/?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function organizationSchema() {
  const sameAs = siteConfig.social.map((s) => s.url);
  return {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    "@id": `${siteConfig.domain}/#organization`,
    name: siteConfig.name,
    url: `${siteConfig.domain}/`,
    ...(siteConfig.logo ? { logo: absoluteUrl(siteConfig.logo.src) } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.whatsappDisplayNumber.replace(/\s+/g, "-"),
      contactType: "customer service",
      areaServed: siteConfig.country,
      availableLanguage: ["en"],
    },
  };
}

export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

/**
 * Product structured data. Returns null while prices are placeholders, so
 * no unverified offer data is ever published.
 */
export function productSchema(product: PerfumeProduct) {
  if (product.pricesArePlaceholders) return null;
  const prices = getOrderableVariants(product).map((v) => v.price);
  const url = absoluteUrl(productPath(product));
  // Placeholder illustrations are not product photos, so they are left out.
  const images = product.images
    .filter((img) => !img.src.includes("/placeholders/"))
    .map((img) => absoluteUrl(img.src));

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.seo.description || product.shortDescription,
    url,
    sku: product.id,
    ...(images.length ? { image: images } : {}),
    ...(product.brand ? { brand: { "@type": "Brand", name: product.brand } } : {}),
    ...(product.fragranceFamily ? { category: `Perfume > ${product.fragranceFamily}` } : { category: "Perfume" }),
    ...(prices.length
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: siteConfig.currency,
            lowPrice: Math.min(...prices),
            highPrice: Math.max(...prices),
            offerCount: prices.length,
            url,
          },
        }
      : {}),
  };
}
