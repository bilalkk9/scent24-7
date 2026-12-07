export type VariantSize = "30ml" | "50ml" | "100ml";

export type ProductVariant = {
  size: VariantSize;
  /** PKR, whole rupees. Use null when the price is not yet known: ordering is then disabled. */
  price: number | null;
  /** Set to false to hide this size from the product page. */
  available: boolean;
};

export type ProductImage = {
  /** Path inside /public, e.g. "/images/products/bleu-01.webp". */
  src: string;
  /** Describe the real photo. For generic placeholders, say it is a placeholder. */
  alt: string;
  width: number;
  height: number;
};

export type PerfumeProduct = {
  id: string;
  /** Lowercase URL segment: /perfumes/[slug]/ */
  slug: string;
  name: string;
  /** Brand shown on the product. For SCENT 24/7 impressions this is SCENT 24/7. */
  brand?: string;
  /** Name of the well-known fragrance this impression is inspired by. */
  inspiredBy?: string;
  shortDescription: string;
  /** Paragraphs separated by blank lines. */
  description: string;
  categorySlugs: string[];
  fragranceFamily?: string;
  topNotes?: string[];
  heartNotes?: string[];
  baseNotes?: string[];
  /**
   * "reference" = notes published for the original fragrance, shown as a
   * reference for the inspired-by profile. "verified" = owner-confirmed notes
   * of this exact product.
   */
  notesSource?: "reference" | "verified";
  variants: ProductVariant[];
  images: ProductImage[];
  featured: boolean;
  /** Lower numbers appear first in "Featured" sort order. */
  featuredOrder?: number;
  published: boolean;
  /**
   * true while prices are development samples. The site shows a preview
   * notice and omits product price structured data until this is false.
   */
  pricesArePlaceholders?: boolean;
  relatedProductSlugs?: string[];
  seo: {
    title?: string;
    description?: string;
  };
};

export type Category = {
  slug: string;
  name: string;
  /** One-line summary used on cards and in meta descriptions. */
  summary: string;
  /** Longer introduction shown at the top of the category page. */
  intro: string;
  seo: {
    title?: string;
    description?: string;
  };
};

export type CustomerReview = {
  id: string;
  /** Omit for a store-wide review. */
  productSlug?: string;
  /** Use first name or "Verified customer" unless the customer consented to full attribution. */
  customerDisplayName: string;
  reviewText: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** ISO date, e.g. "2027-01-15". */
  datePublished: string;
  /** Only approved reviews are shown. */
  approved: boolean;
};
