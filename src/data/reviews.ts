import type { CustomerReview } from "./types.ts";

/**
 * Genuine customer reviews only.
 *
 * Rules:
 *  - Add only real feedback, with the customer's permission to publish it.
 *  - Use a first name or "Verified customer" unless the customer agreed to full attribution.
 *  - Set `approved: true` to show a review on the site.
 *  - Never write sample or made-up reviews here.
 *
 * Example (copy, fill in, and set approved to true):
 * {
 *   id: "r001",
 *   productSlug: "inspired-by-bleu-de-chanel",   // omit for a store-wide review
 *   customerDisplayName: "Ayesha",
 *   reviewText: "Exactly what the customer wrote.",
 *   rating: 5,
 *   datePublished: "2027-01-15",
 *   approved: true,
 * }
 */
export const reviews: CustomerReview[] = [];
