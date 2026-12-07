import { products } from "../data/products.ts";
import { categories } from "../data/categories.ts";
import { reviews } from "../data/reviews.ts";
import type { Category, PerfumeProduct, ProductVariant } from "../data/types.ts";

export type OrderableVariant = ProductVariant & { price: number };

const SIZE_ORDER = { "30ml": 1, "50ml": 2, "100ml": 3 } as const;

export function getPublishedProducts(): PerfumeProduct[] {
  return products.filter((p) => p.published);
}

export function getProductBySlug(slug: string): PerfumeProduct | undefined {
  return getPublishedProducts().find((p) => p.slug === slug);
}

/** Available variants, smallest size first. */
export function getAvailableVariants(product: PerfumeProduct): ProductVariant[] {
  return product.variants
    .filter((v) => v.available)
    .sort((a, b) => SIZE_ORDER[a.size] - SIZE_ORDER[b.size]);
}

/** Available variants with a valid price: the only ones that can be ordered. */
export function getOrderableVariants(product: PerfumeProduct): OrderableVariant[] {
  return getAvailableVariants(product).filter(
    (v): v is OrderableVariant => typeof v.price === "number" && Number.isFinite(v.price) && v.price > 0,
  );
}

export function getLowestPrice(product: PerfumeProduct): number | null {
  const prices = getOrderableVariants(product).map((v) => v.price);
  return prices.length ? Math.min(...prices) : null;
}

export function getFeaturedProducts(): PerfumeProduct[] {
  return sortByFeatured(getPublishedProducts().filter((p) => p.featured));
}

export function sortByFeatured(list: PerfumeProduct[]): PerfumeProduct[] {
  return [...list].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    const ao = a.featuredOrder ?? Number.MAX_SAFE_INTEGER;
    const bo = b.featuredOrder ?? Number.MAX_SAFE_INTEGER;
    if (ao !== bo) return ao - bo;
    return a.name.localeCompare(b.name);
  });
}

/** Categories that contain at least one published product. */
export function getActiveCategories(): Category[] {
  const published = getPublishedProducts();
  return categories.filter((c) => published.some((p) => p.categorySlugs.includes(c.slug)));
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProductsInCategory(slug: string): PerfumeProduct[] {
  return sortByFeatured(getPublishedProducts().filter((p) => p.categorySlugs.includes(slug)));
}

export function getCategoriesForProduct(product: PerfumeProduct): Category[] {
  return product.categorySlugs
    .map((slug) => getCategoryBySlug(slug))
    .filter((c): c is Category => Boolean(c));
}

/** Distinct fragrance families among published products, alphabetical. */
export function getFragranceFamilies(): string[] {
  const set = new Set<string>();
  for (const p of getPublishedProducts()) if (p.fragranceFamily) set.add(p.fragranceFamily);
  return [...set].sort((a, b) => a.localeCompare(b));
}

/**
 * Related perfumes: explicit slugs first, then a deterministic fallback
 * ranked by shared fragrance family and shared categories. Never includes
 * the current product and never changes between builds.
 */
export function getRelatedProducts(product: PerfumeProduct, limit = 3): PerfumeProduct[] {
  const published = getPublishedProducts().filter((p) => p.id !== product.id);
  const result: PerfumeProduct[] = [];

  for (const slug of product.relatedProductSlugs ?? []) {
    const match = published.find((p) => p.slug === slug);
    if (match && !result.includes(match)) result.push(match);
  }

  if (result.length < limit) {
    const scored = published
      .filter((p) => !result.includes(p))
      .map((p) => {
        let score = 0;
        if (product.fragranceFamily && p.fragranceFamily === product.fragranceFamily) score += 2;
        score += p.categorySlugs.filter((c) => product.categorySlugs.includes(c)).length;
        return { p, score };
      })
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score || a.p.name.localeCompare(b.p.name));
    for (const { p } of scored) {
      if (result.length >= limit) break;
      result.push(p);
    }
  }

  return result.slice(0, limit);
}

export function getApprovedReviews(productSlug?: string) {
  return reviews
    .filter((r) => r.approved && (productSlug ? r.productSlug === productSlug : true))
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

/** True while any published product still uses development sample prices. */
export function catalogueHasPlaceholderPrices(): boolean {
  return getPublishedProducts().some((p) => p.pricesArePlaceholders);
}

export function productPath(product: PerfumeProduct): string {
  return `/perfumes/${product.slug}/`;
}

export function categoryPath(category: Category): string {
  return `/categories/${category.slug}/`;
}
