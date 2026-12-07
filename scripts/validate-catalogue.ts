/**
 * Catalogue validator. Runs before every build (`npm run build`) and can be
 * run on its own with `npm run validate`.
 *
 * Errors stop the build. Warnings are printed but allow the build to continue.
 * Runs on Node 22.18+ / 24, which can execute TypeScript directly.
 */
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { products } from "../src/data/products.ts";
import { categories } from "../src/data/categories.ts";
import { reviews } from "../src/data/reviews.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");

const errors: string[] = [];
const warnings: string[] = [];
const VALID_SIZES = new Set(["30ml", "50ml", "100ml"]);
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function duplicates(values: string[]): string[] {
  const seen = new Set<string>();
  const dupes = new Set<string>();
  for (const v of values) (seen.has(v) ? dupes : seen).add(v);
  return [...dupes];
}

// Categories
for (const d of duplicates(categories.map((c) => c.slug))) errors.push(`Duplicate category slug: "${d}"`);
for (const c of categories) {
  if (!SLUG_RE.test(c.slug)) errors.push(`Category slug "${c.slug}" must be lowercase words separated by hyphens.`);
  if (!c.seo.description && !c.summary) errors.push(`Category "${c.slug}" needs an SEO description or summary.`);
}
const categorySlugs = new Set(categories.map((c) => c.slug));

// Products
for (const d of duplicates(products.map((p) => p.slug))) errors.push(`Duplicate product slug: "${d}"`);
for (const d of duplicates(products.map((p) => p.id))) errors.push(`Duplicate product id: "${d}"`);
const productSlugs = new Set(products.map((p) => p.slug));
const publishedSlugs = new Set(products.filter((p) => p.published).map((p) => p.slug));

for (const p of products) {
  const label = `Product "${p.slug}"`;
  if (!SLUG_RE.test(p.slug)) errors.push(`${label}: slug must be lowercase words separated by hyphens.`);
  if (!p.name.trim()) errors.push(`${label}: name is empty.`);

  for (const c of p.categorySlugs) {
    if (!categorySlugs.has(c)) errors.push(`${label}: unknown category "${c}".`);
  }
  if (p.published && p.categorySlugs.length === 0) warnings.push(`${label}: has no category.`);

  for (const r of p.relatedProductSlugs ?? []) {
    if (r === p.slug) errors.push(`${label}: lists itself as a related product.`);
    else if (!productSlugs.has(r)) errors.push(`${label}: related product "${r}" does not exist.`);
    else if (p.published && !publishedSlugs.has(r)) warnings.push(`${label}: related product "${r}" is unpublished and will be skipped.`);
  }

  for (const d of duplicates(p.variants.map((v) => v.size))) errors.push(`${label}: duplicate variant size "${d}".`);
  for (const v of p.variants) {
    if (!VALID_SIZES.has(v.size)) errors.push(`${label}: invalid size "${v.size}".`);
    if (v.price !== null) {
      if (!Number.isFinite(v.price)) errors.push(`${label}: ${v.size} price is not a number.`);
      else if (v.price < 0) errors.push(`${label}: ${v.size} price is negative.`);
      else if (!Number.isInteger(v.price)) errors.push(`${label}: ${v.size} price must be a whole number of rupees.`);
      else if (v.price === 0) warnings.push(`${label}: ${v.size} price is 0 and will not be orderable.`);
    }
  }

  if (p.images.length === 0) errors.push(`${label}: needs at least one image (a placeholder is fine).`);
  for (const img of p.images) {
    if (!img.src.startsWith("/")) errors.push(`${label}: image path "${img.src}" must start with "/" (relative to /public).`);
    else if (!existsSync(join(publicDir, img.src))) errors.push(`${label}: image file not found: public${img.src}`);
    if (!img.width || !img.height) errors.push(`${label}: image "${img.src}" needs width and height.`);
  }

  if (p.published) {
    const available = p.variants.filter((v) => v.available);
    if (p.variants.length === 0) errors.push(`${label}: published product has no variants.`);
    else if (available.length === 0) warnings.push(`${label}: no sizes are marked available; the order button will be disabled.`);
    const orderable = available.filter((v) => typeof v.price === "number" && v.price > 0);
    if (available.length > 0 && orderable.length === 0) {
      warnings.push(`${label}: no valid price; the WhatsApp order button will be disabled until a price is entered.`);
    }
    if (!p.seo.description?.trim() && !p.shortDescription.trim()) {
      errors.push(`${label}: missing SEO description (seo.description or shortDescription).`);
    }
    if (p.pricesArePlaceholders) warnings.push(`${label}: uses PLACEHOLDER prices. Replace them before launch.`);
    if (p.notesSource === "reference") warnings.push(`${label}: notes are reference notes of the original. Owner must verify.`);
  }
}

// Reviews
for (const d of duplicates(reviews.map((r) => r.id))) errors.push(`Duplicate review id: "${d}"`);
for (const r of reviews) {
  if (r.productSlug && !productSlugs.has(r.productSlug)) errors.push(`Review "${r.id}": unknown product "${r.productSlug}".`);
  if (![1, 2, 3, 4, 5].includes(r.rating)) errors.push(`Review "${r.id}": rating must be 1–5.`);
  if (Number.isNaN(Date.parse(r.datePublished))) errors.push(`Review "${r.id}": invalid datePublished.`);
  if (!r.reviewText.trim()) errors.push(`Review "${r.id}": empty review text.`);
}

// Report
const placeholderCount = warnings.filter((w) => w.includes("PLACEHOLDER")).length;
const otherWarnings = warnings.filter((w) => !w.includes("PLACEHOLDER") && !w.includes("reference notes"));
const notesCount = warnings.filter((w) => w.includes("reference notes")).length;

if (placeholderCount) console.warn(`⚠ ${placeholderCount} published product(s) use placeholder prices. Replace them before launch.`);
if (notesCount) console.warn(`⚠ ${notesCount} product(s) show reference notes of the original fragrance. Owner should verify them.`);
for (const w of otherWarnings) console.warn(`⚠ ${w}`);

if (errors.length) {
  console.error(`\n✖ Catalogue validation failed with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`✔ Catalogue valid: ${products.length} products (${publishedSlugs.size} published), ${categories.length} categories, ${reviews.length} reviews.`);
