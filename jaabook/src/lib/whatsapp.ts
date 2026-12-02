import { siteConfig } from "@/config/site";
import type { CartItem, OrderFormData } from "@/types/book";

export function buildWhatsAppMessage(
  cart: CartItem[],
  formData: OrderFormData
): string {
  const lines: string[] = [];

  lines.push(`Hello ${siteConfig.name}, I would like to order:`);
  lines.push("");

  cart.forEach((item) => {
    const formatLabel = item.selectedFormat
      ? `(${item.selectedFormat})`
      : item.book.format === "both"
        ? "(Both)"
        : `(${item.book.format})`;
    const lineTotal = item.book.price * item.quantity;
    lines.push(
      `${item.quantity} x ${item.book.title} ${formatLabel} - ${siteConfig.currency}${lineTotal}`
    );
  });

  lines.push("");
  const total = cart.reduce(
    (sum, item) => sum + item.book.price * item.quantity,
    0
  );
  lines.push(`Total: ${siteConfig.currency}${total}`);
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
