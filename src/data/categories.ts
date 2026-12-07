import type { Category } from "./types.ts";

/**
 * Catalogue categories. A category page is only generated when at least
 * one published product belongs to it.
 */
export const categories: Category[] = [
  {
    slug: "men",
    name: "Men",
    summary: "Fresh, woody and aromatic impressions made for everyday wear and evenings out.",
    intro:
      "Our men's selection leans toward crisp citrus openings, aromatic herbs and warm woods. Each one is a SCENT 24/7 interpretation of a well-known profile, available in 30ml, 50ml and 100ml so you can try a smaller bottle before committing to a larger one.",
    seo: {
      title: "Men's Perfumes | SCENT 24/7",
      description:
        "Browse SCENT 24/7 men's fragrances, inspired-by impressions with fresh, woody and aromatic profiles in 30ml, 50ml and 100ml. Order on WhatsApp in Pakistan.",
    },
  },
  {
    slug: "women",
    name: "Women",
    summary: "Fruity, floral and soft musky impressions with a bright, polished character.",
    intro:
      "The women's selection gathers fruity and floral profiles, from sparkling fruit openings to soft musk and woods in the dry-down. Every bottle is a SCENT 24/7 interpretation, offered in three sizes and ordered directly through WhatsApp.",
    seo: {
      title: "Women's Perfumes | SCENT 24/7",
      description:
        "Explore SCENT 24/7 women's fragrances, inspired-by impressions with fruity and floral profiles in 30ml, 50ml and 100ml. Order on WhatsApp in Pakistan.",
    },
  },
  {
    slug: "unisex",
    name: "Unisex",
    summary: "Shared scents built around warmth, spice and character, for anyone who likes them.",
    intro:
      "Fragrance doesn't need a label. Our unisex selection collects profiles that wear well on anyone, often warmer, spicier and more textured. Choose a size, add a quantity, and send your enquiry on WhatsApp.",
    seo: {
      title: "Unisex Perfumes | SCENT 24/7",
      description:
        "Discover SCENT 24/7 unisex fragrances, inspired-by impressions for anyone, available in 30ml, 50ml and 100ml. Order on WhatsApp in Pakistan.",
    },
  },
];
