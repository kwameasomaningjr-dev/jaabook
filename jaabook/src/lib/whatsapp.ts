import { siteConfig } from "@/config/site";
import {
  getCartItemUnitPrice,
  getCartTotal,
  hasExclusiveBulkDelivery,
} from "@/lib/cart";
import type { CartItem, OrderFormData } from "@/types/book";

export function buildWhatsAppMessage(
  cart: CartItem[],
  formData: OrderFormData
): string {
  const lines: string[] = [];

  lines.push(`Hello ${siteConfig.name}, I would like to order:`);
  lines.push("");

  cart.forEach((item) => {
    const effectiveFormat =
      item.book.format === "both"
        ? item.selectedFormat || "physical"
        : item.book.format;
    const formatLabel =
      effectiveFormat === "digital" ? "PDF Copy" : "Printed Copy";
    const lineTotal = getCartItemUnitPrice(item) * item.quantity;
    lines.push(
      `${item.quantity} x ${item.book.title} (${formatLabel}) - ${siteConfig.currency}${lineTotal}`
    );
  });

  lines.push("");
  const total = getCartTotal(cart);
  lines.push(`Total: ${siteConfig.currency}${total}`);

  if (hasExclusiveBulkDelivery(cart)) {
    lines.push("Delivery Package: Exclusive delivery applied (above 10 printed copies)");
  }

  lines.push("");
  lines.push(`Name: ${formData.name}`);
  lines.push(`Phone: ${formData.phone}`);

  if (formData.deliveryLocation) {
    lines.push(`Delivery location: ${formData.deliveryLocation}`);
  }

  return lines.join("\n");
}

export function getWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`;
}

export function openWhatsApp(message: string): void {
  const url = getWhatsAppUrl(message);
  window.open(url, "_blank", "noopener,noreferrer");
}
