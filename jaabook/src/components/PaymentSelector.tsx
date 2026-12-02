"use client";

import { siteConfig } from "@/config/site";
import type { PaymentMethod } from "@/types/book";

interface PaymentSelectorProps {
  paymentMethod: PaymentMethod;
  onChangeMethod: (method: PaymentMethod) => void;
  paymentReference: string;
  onChangeReference: (ref: string) => void;
  allowCashOnDelivery: boolean;
}

export function PaymentSelector({
  paymentMethod,
  onChangeMethod,
  paymentReference,
  onChangeReference,
  allowCashOnDelivery,
}: PaymentSelectorProps) {
  return (
    <div className="space-y-3">
      <span id="payment-method-label" className="label">
        Payment Option <span className="text-red-600">*</span>
      </span>

      <div
        className="space-y-2.5"
        role="radiogroup"
        aria-labelledby="payment-method-label"
      >
        <button
          type="button"
          role="radio"
          aria-checked={paymentMethod === "momo"}
          onClick={() => onChangeMethod("momo")}
          className={`w-full p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
            paymentMethod === "momo"
              ? "bg-cream-light border-forest ring-2 ring-forest/20"
              : "bg-white border-border hover:border-ink"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-ink">
              Mobile Money (MoMo)
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wide text-forest">
              PDF &amp; Print
            </span>
          </div>
          <p className="text-xs text-muted mt-1">
            {siteConfig.payment.momoNumber} &middot;{" "}
            <strong className="text-ink">{siteConfig.payment.momoName}</strong>
          </p>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={paymentMethod === "bank"}
          onClick={() => onChangeMethod("bank")}
          className={`w-full p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
            paymentMethod === "bank"
              ? "bg-cream-light border-forest ring-2 ring-forest/20"
              : "bg-white border-border hover:border-ink"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-ink">
              Bank Transfer ({siteConfig.payment.bankName})
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wide text-forest">
              PDF &amp; Print
            </span>
          </div>
          <p className="text-xs text-muted mt-1">
            Acct: <strong className="text-ink tabular-nums">{siteConfig.payment.bankAccountNumber}</strong> &middot;{" "}
            <strong className="text-ink">{siteConfig.payment.bankAccountName}</strong>
          </p>
        </button>

        {allowCashOnDelivery && (
          <button
            type="button"
            role="radio"
            aria-checked={paymentMethod === "cod"}
            onClick={() => onChangeMethod("cod")}
            className={`w-full p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
              paymentMethod === "cod"
                ? "bg-cream-light border-forest ring-2 ring-forest/20"
                : "bg-white border-border hover:border-ink"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-ink">
                Cash on Delivery
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                Printed Only
              </span>
            </div>
            <p className="text-xs text-muted mt-1">
              Pay when your printed books are delivered.
            </p>
          </button>
        )}
      </div>

      {paymentMethod !== "cod" && (
        <div className="pt-1">
          <label className="label" htmlFor="payment-reference">
            {paymentMethod === "momo"
              ? "MoMo Transaction ID (optional)"
              : "Bank Transfer Reference (optional)"}
          </label>
          <input
            id="payment-reference"
            type="text"
            className="input text-sm"
            value={paymentReference}
            onChange={(e) => onChangeReference(e.target.value)}
            placeholder={
              paymentMethod === "momo"
                ? "Enter Transaction ID if already sent"
                : "Enter transfer reference if already sent"
            }
          />
          <p className="text-[11px] text-muted mt-1">
            Only the Author ({siteConfig.authorDisplay}) approves payment after verifying receipt on WhatsApp.
          </p>
        </div>
      )}
    </div>
  );
}
