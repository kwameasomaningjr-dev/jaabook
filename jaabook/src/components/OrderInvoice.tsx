"use client";

import { siteConfig } from "@/config/site";
import {
  getCartItemUnitPrice,
  getCartTotal,
  hasExclusiveBulkDelivery,
} from "@/lib/cart";
import { getPaymentMethodLabel } from "@/lib/whatsapp";
import type { CartItem, OrderFormData } from "@/types/book";

interface OrderInvoiceProps {
  items: CartItem[];
  orderData: OrderFormData & { referenceId: string; issuedAt: string };
  onPrint: () => void;
  onSendWhatsApp: () => void;
  onEdit: () => void;
}

export function OrderInvoice({
  items,
  orderData,
  onPrint,
  onSendWhatsApp,
  onEdit,
}: OrderInvoiceProps) {
  const total = getCartTotal(items);
  const bulkDelivery = hasExclusiveBulkDelivery(items);

  return (
    <div
      id="printable-invoice"
      className="max-w-3xl mx-auto bg-white border border-border rounded-2xl p-6 sm:p-8 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-border">
        <div>
          <span className="font-heading font-bold text-2xl text-ink tracking-tight block">
            {siteConfig.name}
          </span>
          <p className="text-xs text-muted mt-1">
            Official Order Invoice / Pre-Approval Receipt
          </p>
          <p className="text-xs text-muted">
            Author: {siteConfig.authorDisplay} &middot; {siteConfig.phoneNumber}
          </p>
        </div>

        <div className="sm:text-right">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/40">
            Pending Author Approval
          </span>
          <p className="text-xs font-semibold text-ink mt-2 tabular-nums">
            Ref: {orderData.referenceId}
          </p>
          <p className="text-xs text-muted tabular-nums">{orderData.issuedAt}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 py-5 border-b border-border text-sm">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
            Buyer Details
          </h2>
          <p className="font-semibold text-ink">{orderData.name}</p>
          <p className="text-muted text-xs mt-0.5">{orderData.phone}</p>
          {orderData.deliveryLocation && (
            <p className="text-muted text-xs mt-0.5">
              Delivery: {orderData.deliveryLocation}
            </p>
          )}
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
            Selected Payment Option
          </h2>
          <p className="font-semibold text-ink text-xs sm:text-sm">
            {getPaymentMethodLabel(orderData.paymentMethod)}
          </p>
          {orderData.paymentReference?.trim() && (
            <p className="text-xs text-muted mt-1 tabular-nums">
              Txn / Ref: <strong className="text-ink">{orderData.paymentReference.trim()}</strong>
            </p>
          )}
        </div>
      </div>

      <div className="py-5 border-b border-border overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-border text-muted text-[11px] uppercase tracking-wider">
              <th className="pb-2.5 font-semibold">Book Title</th>
              <th className="pb-2.5 font-semibold">Format</th>
              <th className="pb-2.5 font-semibold text-center">Qty</th>
              <th className="pb-2.5 font-semibold text-right">Unit</th>
              <th className="pb-2.5 font-semibold text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {items.map((item) => {
              const effectiveFormat =
                item.book.format === "both"
                  ? item.selectedFormat || "physical"
                  : item.book.format;
              const unit = getCartItemUnitPrice(item);
              return (
                <tr key={`${item.book.id}-${effectiveFormat}`}>
                  <td className="py-3 pr-3 font-medium text-ink">
                    {item.book.title}
                  </td>
                  <td className="py-3 pr-3 text-muted">
                    {effectiveFormat === "digital" ? "PDF Copy" : "Printed Copy"}
                  </td>
                  <td className="py-3 px-2 text-center tabular-nums text-ink">
                    {item.quantity}
                  </td>
                  <td className="py-3 pl-2 text-right tabular-nums text-muted">
                    {siteConfig.currency}{unit}
                  </td>
                  <td className="py-3 pl-2 text-right font-semibold tabular-nums text-ink">
                    {siteConfig.currency}{unit * item.quantity}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="py-5 space-y-2 text-sm">
        {bulkDelivery && (
          <div className="flex justify-between text-forest font-medium text-xs sm:text-sm">
            <span>Delivery Package</span>
            <span>Exclusive Delivery Applied (Above 10 Printed Copies)</span>
          </div>
        )}
        <div className="flex justify-between items-center pt-2">
          <span className="font-semibold text-ink text-base">Total Payable</span>
          <span className="font-sans font-bold text-2xl text-ink tabular-nums">
            {siteConfig.currency}{total}
          </span>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-cream-light border border-border text-xs text-muted leading-relaxed mb-6">
        <strong className="text-ink">Important Verification Notice:</strong> This auto-generated invoice is{" "}
        <strong className="text-ink">awaiting payment approval by the Author ({siteConfig.authorDisplay})</strong>.
        Send this invoice to WhatsApp to confirm payment. PDFs and printed books are released only after the Author verifies payment.
      </div>

      <div className="no-print flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={onSendWhatsApp}
          className="btn-primary flex-1 py-3.5 text-sm font-semibold"
        >
          Send invoice &amp; order on WhatsApp
        </button>
        <button
          type="button"
          onClick={onPrint}
          className="btn-accent py-3.5 px-5 text-sm font-semibold"
        >
          Print / Save PDF Invoice
        </button>
        <button
          type="button"
          onClick={onEdit}
          className="btn-outline py-3.5 px-5 text-sm"
        >
          Edit details
        </button>
      </div>
    </div>
  );
}
