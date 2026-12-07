import type { PerfumeProduct, ProductImage, ProductVariant } from "./types.ts";

/* ---------------------------------------------------------------------------
 * PRODUCT CATALOGUE
 *
 * ⚠ DEVELOPMENT DATA: review before launch.
 *  - Prices are SAMPLE prices for testing the order flow. Each product has
 *    `pricesArePlaceholders: true`, which makes the site show a preview
 *    notice and leaves out price structured data. Enter real prices,
 *    then set it to false.
 *  - Products are "inspired-by" impressions (owner-confirmed). Names state
 *    this explicitly to avoid implying they are original designer products.
 *  - Notes marked `notesSource: "reference"` are the publicly listed notes
 *    of the ORIGINAL fragrance. The owner must check them against each blend.
 *  - Categories for J. Spark and Dirham are best guesses (see README).
 *  - Images are placeholders. Replace `images` with real product photos.
 * ------------------------------------------------------------------------- */

/** Sample prices used only while testing. Replace with real prices. */
const samplePrices = (p30: number, p50: number, p100: number): ProductVariant[] => [
  { size: "30ml", price: p30, available: true },
  { size: "50ml", price: p50, available: true },
  { size: "100ml", price: p100, available: true },
];

const placeholder = (n: 1 | 2 | 3 | 4 | 5 | 6): ProductImage => ({
  src: `/images/placeholders/perfume-placeholder-0${n}.svg`,
  alt: "Placeholder bottle illustration; product photo coming soon",
  width: 800,
  height: 1000,
});

export const products: PerfumeProduct[] = [
  {
    id: "p001",
    slug: "inspired-by-bleu-de-chanel",
    name: "Inspired by Bleu de Chanel",
    brand: "SCENT 24/7",
    inspiredBy: "Bleu de Chanel",
    shortDescription:
      "A clean, citrus-led woody aromatic impression: bright at first, then smooth and dry.",
    description: `Our interpretation of one of the most recognisable modern woody aromatics. It opens with a sharp citrus lift, moves into a gently spiced heart, and settles into a dry, polished base of woods and incense.

It is an easy, versatile profile that suits office days as comfortably as evenings. Choose 30ml to get to know it, or 50ml and 100ml if you already know it is your scent.`,
    categorySlugs: ["men"],
    fragranceFamily: "Woody Aromatic",
    topNotes: ["Grapefruit", "Lemon", "Mint", "Pink pepper"],
    heartNotes: ["Ginger", "Nutmeg", "Jasmine"],
    baseNotes: ["Incense", "Vetiver", "Cedar", "Sandalwood"],
    notesSource: "reference",
    variants: samplePrices(2500, 3500, 5500),
    images: [placeholder(1)],
    featured: true,
    featuredOrder: 1,
    published: true,
    pricesArePlaceholders: true,
    relatedProductSlugs: ["inspired-by-creed-aventus", "inspired-by-dunhill-desire"],
    seo: {
      title: "Inspired by Bleu de Chanel: Woody Aromatic Impression | SCENT 24/7",
      description:
        "A SCENT 24/7 impression inspired by Bleu de Chanel, a citrus-led woody aromatic profile in 30ml, 50ml and 100ml. Order on WhatsApp in Pakistan.",
    },
  },
  {
    id: "p002",
    slug: "inspired-by-creed-aventus",
    name: "Inspired by Creed Aventus",
    brand: "SCENT 24/7",
    inspiredBy: "Creed Aventus",
    shortDescription:
      "A fruity, smoky chypre impression with pineapple brightness over birch and musk.",
    description: `An interpretation of a fruity chypre profile that many people recognise from its first spray: juicy pineapple and blackcurrant up top, a lightly smoky birch heart, and a mossy, musky finish.

It reads confident without being heavy, and the fruit-and-smoke contrast keeps it interesting as it develops on skin.`,
    categorySlugs: ["men"],
    fragranceFamily: "Fruity Chypre",
    topNotes: ["Pineapple", "Bergamot", "Blackcurrant", "Apple"],
    heartNotes: ["Birch", "Patchouli", "Jasmine", "Rose"],
    baseNotes: ["Musk", "Oakmoss", "Ambergris", "Vanilla"],
    notesSource: "reference",
    variants: samplePrices(2500, 3500, 5500),
    images: [placeholder(2)],
    featured: true,
    featuredOrder: 2,
    published: true,
    pricesArePlaceholders: true,
    relatedProductSlugs: ["inspired-by-bleu-de-chanel", "inspired-by-dunhill-desire"],
    seo: {
      title: "Inspired by Creed Aventus: Fruity Chypre Impression | SCENT 24/7",
      description:
        "A SCENT 24/7 impression inspired by Creed Aventus, with pineapple, birch and musk, in 30ml, 50ml and 100ml. Order on WhatsApp in Pakistan.",
    },
  },
  {
    id: "p003",
    slug: "inspired-by-victorias-secret-bombshell",
    name: "Inspired by Victoria's Secret Bombshell",
    brand: "SCENT 24/7",
    inspiredBy: "Victoria's Secret Bombshell",
    shortDescription:
      "A sparkling fruity floral impression: passion fruit and berries over a soft peony heart.",
    description: `Our take on a bright, playful fruity floral. Juicy passion fruit, citrus and berries lead into a soft floral heart built around peony, finishing on a light musky, woody base.

It is cheerful and easy to wear, a profile many people reach for during the day and in warmer weather.`,
    categorySlugs: ["women"],
    fragranceFamily: "Fruity Floral",
    topNotes: ["Passion fruit", "Grapefruit", "Pineapple", "Strawberry"],
    heartNotes: ["Peony", "Vanilla orchid", "Jasmine"],
    baseNotes: ["Musk", "Woody notes", "Oakmoss"],
    notesSource: "reference",
    variants: samplePrices(2500, 3500, 5500),
    images: [placeholder(3)],
    featured: true,
    featuredOrder: 3,
    published: true,
    pricesArePlaceholders: true,
    relatedProductSlugs: [],
    seo: {
      title: "Inspired by Victoria's Secret Bombshell: Fruity Floral | SCENT 24/7",
      description:
        "A SCENT 24/7 impression inspired by Victoria's Secret Bombshell, a fruity floral with passion fruit and peony, in 30ml, 50ml and 100ml. Order on WhatsApp.",
    },
  },
  {
    id: "p004",
    slug: "inspired-by-dirham",
    name: "Inspired by Dirham",
    brand: "SCENT 24/7",
    inspiredBy: "Dirham",
    shortDescription:
      "A SCENT 24/7 impression inspired by Dirham. Full scent profile coming soon.",
    description: `Our interpretation of Dirham, a scent many of our customers ask for by name. We are finalising the full description and note breakdown for this impression.

Message us on WhatsApp if you would like to know more about how it smells before you order.`,
    categorySlugs: ["unisex"],
    variants: samplePrices(2500, 3500, 5500),
    images: [placeholder(4)],
    featured: true,
    featuredOrder: 4,
    published: true,
    pricesArePlaceholders: true,
    seo: {
      title: "Inspired by Dirham: Fragrance Impression | SCENT 24/7",
      description:
        "A SCENT 24/7 fragrance impression inspired by Dirham, available in 30ml, 50ml and 100ml. Enquire and order on WhatsApp in Pakistan.",
    },
  },
  {
    id: "p005",
    slug: "inspired-by-j-spark",
    name: "Inspired by J. Spark",
    brand: "SCENT 24/7",
    inspiredBy: "J. Spark",
    shortDescription:
      "A SCENT 24/7 impression inspired by J. Spark. Full scent profile coming soon.",
    description: `Our interpretation of J. Spark, a familiar name for many fragrance buyers in Pakistan. We are finalising the full description and note breakdown for this impression.

Send us a message on WhatsApp if you have questions about the scent before ordering.`,
    categorySlugs: ["unisex"],
    variants: samplePrices(2500, 3500, 5500),
    images: [placeholder(5)],
    featured: false,
    published: true,
    pricesArePlaceholders: true,
    seo: {
      title: "Inspired by J. Spark: Fragrance Impression | SCENT 24/7",
      description:
        "A SCENT 24/7 fragrance impression inspired by J. Spark, available in 30ml, 50ml and 100ml. Enquire and order on WhatsApp in Pakistan.",
    },
  },
  {
    id: "p006",
    slug: "inspired-by-dunhill-desire",
    name: "Inspired by Dunhill Desire",
    brand: "SCENT 24/7",
    inspiredBy: "Dunhill Desire",
    shortDescription:
      "A warm fruity woody impression: crisp apple and citrus over rose, woods and vanilla.",
    description: `An interpretation of a warm, fruity woody profile. A crisp apple and citrus opening gives way to a rose and woods heart, drying down to soft vanilla and musk.

It has an inviting, slightly sweet warmth that many people enjoy in the cooler months and in the evening.`,
    categorySlugs: ["men"],
    fragranceFamily: "Fruity Woody",
    topNotes: ["Apple", "Lemon", "Bergamot"],
    heartNotes: ["Rose", "Teak wood", "Patchouli"],
    baseNotes: ["Vanilla", "Musk", "Vetiver"],
    notesSource: "reference",
    variants: samplePrices(2500, 3500, 5500),
    images: [placeholder(6)],
    featured: false,
    published: true,
    pricesArePlaceholders: true,
    relatedProductSlugs: ["inspired-by-bleu-de-chanel", "inspired-by-creed-aventus"],
    seo: {
      title: "Inspired by Dunhill Desire: Fruity Woody Impression | SCENT 24/7",
      description:
        "A SCENT 24/7 impression inspired by Dunhill Desire, with apple, rose, woods and vanilla, in 30ml, 50ml and 100ml. Order on WhatsApp in Pakistan.",
    },
  },
];
