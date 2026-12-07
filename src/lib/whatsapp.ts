import { siteConfig, whatsappBaseUrl } from "../config/site.ts";
import { formatPrice } from "./format.ts";

export type OrderDetails = {
  productName: string;
  size: string;
  quantity: number;
  unitPrice: number;
  productUrl: string;
};

/** Clamp any input to a whole number between 1 and the configured maximum. */
export function sanitiseQuantity(value: unknown): number {
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.min(n, siteConfig.maxOrderQuantity);
}

export function buildOrderMessage(order: OrderDetails): string {
  const quantity = sanitiseQuantity(order.quantity);
  const total = order.unitPrice * quantity;
  return [
    `Hello ${siteConfig.name},`,
    "",
    "I would like to enquire about placing an order:",
    "",
    `Product: ${order.productName}`,
    `Size: ${order.size}`,
    `Quantity: ${quantity}`,
    `Unit price: ${formatPrice(order.unitPrice)}`,
    `Estimated total: ${formatPrice(total)}`,
    `Product link: ${order.productUrl}`,
    "",
    "Please confirm availability and delivery details.",
    "",
    "Thank you.",
  ].join("\n");
}

/** wa.me link with the message safely encoded. */
export function buildWhatsAppUrl(message: string): string {
  return `${whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildOrderUrl(order: OrderDetails): string {
  return buildWhatsAppUrl(buildOrderMessage(order));
}

/** General enquiry link, used where no specific product is selected. */
export function buildGeneralEnquiryUrl(context?: string): string {
  const lines = [`Hello ${siteConfig.name},`, ""];
  lines.push(context ? `I have a question about ${context}.` : "I have a question about your fragrances.");
  return buildWhatsAppUrl(lines.join("\n"));
}
