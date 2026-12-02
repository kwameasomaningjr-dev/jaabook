import { siteConfig } from "@/config/site";
import {
  getCartItemUnitPrice,
  getCartTotal,
  hasExclusiveBulkDelivery,
} from "@/lib/cart";
import type { CartItem, OrderFormData, PaymentMethod } from "@/types/book";

export function generateOrderReference(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `JAA-${yyyy}${mm}${dd}-${suffix}`;
}

export function getPaymentMethodLabel(method: PaymentMethod): string {
  if (method === "momo") {
    return `Mobile Money (MoMo: ${siteConfig.payment.momoNumber} - ${siteConfig.payment.momoName})`;
  }
  if (method === "bank") {
    return `Bank Transfer (${siteConfig.payment.bankName} Acct: ${siteConfig.payment.bankAccountNumber} - ${siteConfig.payment.bankAccountName})`;
  }
  return "Cash on Delivery (Printed Copies Only)";
}

export function buildWhatsAppMessage(
  cart: CartItem[],
  formData: OrderFormData,
  options?: { isTitleRequest?: boolean }
): string {
  const lines: string[] = [];

  lines.push(
    options?.isTitleRequest
      ? `Hello ${siteConfig.name}, I would like to request/order a book by title:`
      : `Hello ${siteConfig.name}, I would like to order:`
  );
  if (formData.referenceId) {
    lines.push(`Invoice Ref: ${formData.referenceId}`);
  }
  lines.push("Status: Pending Author Payment Approval");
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
  lines.push(`Payment Option: ${getPaymentMethodLabel(formData.paymentMethod)}`);
  if (formData.paymentReference?.trim()) {
    lines.push(`Payment Ref / Txn ID: ${formData.paymentReference.trim()}`);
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
