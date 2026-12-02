"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookCoverPlaceholder } from "@/components/BookCoverPlaceholder";
import { PaymentSelector } from "@/components/PaymentSelector";
import { OrderInvoice } from "@/components/OrderInvoice";
import { useCart } from "@/components/CartContext";
import {
  getCartItemUnitPrice,
  getPhysicalBookCount,
  hasExclusiveBulkDelivery,
  hasPhysicalBooks,
} from "@/lib/cart";
import {
  buildWhatsAppMessage,
  generateOrderReference,
  openWhatsApp,
} from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";
import type { OrderFormData, PaymentMethod } from "@/types/book";

export default function CartPage() {
  const {
    cart,
    total,
    itemCount,
    removeItem,
    updateItemQuantity,
    updateItemFormat,
    clearCart,
  } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("momo");
  const [paymentReference, setPaymentReference] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [invoiceData, setInvoiceData] = useState<
    (OrderFormData & { referenceId: string; issuedAt: string }) | null
  >(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const deliveryLocationRequired = hasPhysicalBooks(cart);
  const physicalCount = getPhysicalBookCount(cart);
  const exclusiveBulkDelivery = hasExclusiveBulkDelivery(cart);
  const copiesNeededForBulk = Math.max(
    0,
    siteConfig.pricing.bulkDeliveryMinCopies - physicalCount
  );

  useEffect(() => {
    if (!deliveryLocationRequired && paymentMethod === "cod") {
      setPaymentMethod("momo");
    }
  }, [deliveryLocationRequired, paymentMethod]);

  function handleGenerateInvoice(e: React.FormEvent) {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!name.trim()) {
      setFormError("Please enter your full name.");
      return;
    }

    if (!phone.trim()) {
      setFormError("Please enter your phone or WhatsApp number.");
      return;
    }

    if (deliveryLocationRequired && !deliveryLocation.trim()) {
      setFormError("Delivery location is required for orders containing printed books.");
      return;
    }

    setFormError(null);
    const issuedAt = new Date().toLocaleString("en-GH", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    setInvoiceData({
      name: name.trim(),
      phone: phone.trim(),
      deliveryLocation: deliveryLocationRequired ? deliveryLocation.trim() : "",
      paymentMethod,
      paymentReference: paymentReference.trim(),
      referenceId: generateOrderReference(),
      issuedAt,
    });
  }

  function handleSendWhatsApp() {
    if (!invoiceData || cart.length === 0) return;

    const orderMessage = buildWhatsAppMessage(cart, invoiceData);
    openWhatsApp(orderMessage);
    setFormSubmitted(true);

    setTimeout(() => {
      clearCart();
    }, 1000);
  }

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1" role="main">
        <section className="section bg-cream" aria-labelledby="cart-heading">
          <div className="container-custom">
            <div className="no-print mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-text mb-1">
                  Checkout
                </p>
                <h1 id="cart-heading" className="font-heading text-3xl font-bold text-ink mb-1">
                  {invoiceData ? "Order Invoice" : "Shopping Cart"}
                </h1>
                <p className="text-muted text-sm tabular-nums" aria-live="polite">
                  {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/request" className="text-sm font-medium text-ink underline underline-offset-4 hover:text-forest">
                  Order by title
                </Link>
                <Link href="/books" className="text-sm font-medium text-ink underline underline-offset-4 hover:text-forest">
                  ← Continue shopping
                </Link>
              </div>
            </div>

            {formSubmitted ? (
              <div className="max-w-xl mx-auto p-8 text-center bg-forest text-cream rounded-2xl shadow-md">
                <h2 className="font-heading text-2xl font-bold text-cream mb-3">
                  Order Sent to WhatsApp
                </h2>
                <p className="text-cream/85 mb-6 text-sm sm:text-base leading-relaxed">
                  WhatsApp has been opened with your invoice reference ({invoiceData?.referenceId}) and order summary.
                  Only the Author ({siteConfig.authorDisplay}) approves payment before sending PDFs or dispatching printed books.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link href="/books" className="btn-accent px-6 py-3 text-sm">
                    Browse more books
                  </Link>
                  <Link href="/" className="btn border border-cream/30 text-cream hover:bg-cream/10 px-6 py-3 text-sm">
                    Back to home
                  </Link>
                </div>
              </div>
            ) : cart.length === 0 ? (
              <div className="max-w-lg mx-auto py-16 px-6 text-center bg-white rounded-2xl border border-border">
                <h2 className="font-heading text-2xl font-bold text-ink mb-2">
                  Your cart is empty
                </h2>
                <p className="text-muted text-sm mb-6">
                  PDF copies are {siteConfig.currency}{siteConfig.pricing.digital} and printed copies are {siteConfig.currency}{siteConfig.pricing.physical}. You can also order any book directly by title.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link href="/books" className="btn-primary text-sm px-6 py-3">
                    Browse books
                  </Link>
                  <Link href="/request" className="btn-outline text-sm px-6 py-3">
                    Order by title
                  </Link>
                </div>
              </div>
            ) : invoiceData ? (
              <OrderInvoice
                items={cart}
                orderData={invoiceData}
                onPrint={() => window.print()}
                onSendWhatsApp={handleSendWhatsApp}
                onEdit={() => setInvoiceData(null)}
              />
            ) : (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  {cart.map((item) => {
                    const effectiveFormat =
                      item.book.format === "both"
                        ? item.selectedFormat || "physical"
                        : item.book.format;
                    const unitPrice = getCartItemUnitPrice(item);

                    return (
                      <div
                        key={`${item.book.id}-${item.selectedFormat || item.book.format}`}
                        className="bg-white border border-border rounded-2xl p-4 sm:p-5 flex gap-4"
                      >
                        <Link
                          href={`/books/${item.book.slug}`}
                          className="relative w-20 sm:w-24 aspect-[3/4] rounded-md overflow-hidden bg-cream-light shrink-0 shadow-xs"
                        >
                          {item.book.coverImage ? (
                            <Image
                              src={item.book.coverImage}
                              alt={`Cover of ${item.book.title}`}
                              fill
                              className="object-contain p-1"
                              sizes="96px"
                            />
                          ) : (
                            <BookCoverPlaceholder
                              title={item.book.title}
                              author={item.book.author}
                              category={item.book.category}
                              compact
                            />
                          )}
                        </Link>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <Link
                                href={`/books/${item.book.slug}`}
                                className="font-sans font-semibold text-base text-ink hover:text-forest line-clamp-1"
                              >
                                {item.book.title}
                              </Link>
                              <p className="text-xs text-muted mt-0.5">
                                {effectiveFormat === "digital"
                                  ? `PDF · ${siteConfig.currency}${unitPrice} each (sent on WhatsApp after payment)`
                                  : `Printed copy · ${siteConfig.currency}${unitPrice} each`}
                              </p>
                            </div>
                            <span className="font-sans font-bold text-ink text-base sm:text-lg tabular-nums shrink-0">
                              {siteConfig.currency}{unitPrice * item.quantity}
                            </span>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <div className="inline-flex items-center border border-border rounded-full bg-cream-light">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateItemQuantity(
                                      item.book.id,
                                      item.quantity - 1,
                                      item.selectedFormat
                                    )
                                  }
                                  disabled={item.quantity <= 1}
                                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-ink hover:bg-cream-dark disabled:opacity-40 rounded-l-full cursor-pointer"
                                  aria-label={`Decrease quantity of ${item.book.title}`}
                                >
                                  -
                                </button>
                                <span className="px-2.5 text-sm font-semibold text-ink min-w-[2rem] text-center tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateItemQuantity(
                                      item.book.id,
                                      item.quantity + 1,
                                      item.selectedFormat
                                    )
                                  }
                                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-ink hover:bg-cream-dark rounded-r-full cursor-pointer"
                                  aria-label={`Increase quantity of ${item.book.title}`}
                                >
                                  +
                                </button>
                              </div>

                              {item.book.format === "both" && (
                                <select
                                  value={effectiveFormat}
                                  onChange={(e) =>
                                    updateItemFormat(
                                      item.book.id,
                                      item.selectedFormat,
                                      e.target.value as "physical" | "digital"
                                    )
                                  }
                                  className="h-10 rounded-full border border-border px-3 text-xs font-medium bg-white text-ink"
                                  aria-label={`Select format for ${item.book.title}`}
                                >
                                  <option value="physical">
                                    Printed ({siteConfig.currency}{siteConfig.pricing.physical})
                                  </option>
                                  <option value="digital">
                                    PDF ({siteConfig.currency}{siteConfig.pricing.digital})
                                  </option>
                                </select>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.book.id, item.selectedFormat)}
                              className="min-h-[40px] px-2 text-xs font-medium text-muted hover:text-red-700 transition-colors cursor-pointer"
                              aria-label={`Remove ${item.book.title} from cart`}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="lg:col-span-5">
                  <form
                    onSubmit={handleGenerateInvoice}
                    className="bg-white border border-border rounded-2xl p-6 sticky top-28"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-border">
                      <h2 className="font-heading text-xl font-bold text-ink">
                        Order Summary
                      </h2>
                      <span className="badge badge-digital">Auto Invoice</span>
                    </div>

                    {exclusiveBulkDelivery ? (
                      <div className="mb-5 p-3.5 rounded-xl bg-forest text-cream text-xs font-medium leading-relaxed">
                        Exclusive delivery package unlocked ({physicalCount} printed copies — above 10 copies)!
                      </div>
                    ) : physicalCount > 0 ? (
                      <div className="mb-5 p-3.5 rounded-xl bg-cream-light border border-border text-xs text-muted leading-relaxed">
                        Add {copiesNeededForBulk} more printed {copiesNeededForBulk === 1 ? "copy" : "copies"} (orders above 10 copies) for the exclusive delivery package.
                      </div>
                    ) : (
                      <div className="mb-5 p-3.5 rounded-xl bg-cream-light border border-border text-xs text-muted leading-relaxed">
                        PDF order ({siteConfig.currency}{siteConfig.pricing.digital} each) — sent via WhatsApp once the Author validates payment.
                      </div>
                    )}

                    <div className="space-y-4 mb-6">
                      <div>
                        <label className="label" htmlFor="customer-name">
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="customer-name"
                          type="text"
                          required
                          autoComplete="name"
                          className="input text-sm"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            setFormError(null);
                          }}
                          placeholder="e.g. Kwame Mensah"
                        />
                      </div>

                      <div>
                        <label className="label" htmlFor="customer-phone">
                          Phone / WhatsApp Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="customer-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          className="input text-sm"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            setFormError(null);
                          }}
                          placeholder="e.g. 059 561 9329"
                        />
                      </div>

                      {deliveryLocationRequired && (
                        <div>
                          <label className="label" htmlFor="delivery-location">
                            Delivery Location <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="delivery-location"
                            type="text"
                            required
                            autoComplete="street-address"
                            className="input text-sm"
                            value={deliveryLocation}
                            onChange={(e) => {
                              setDeliveryLocation(e.target.value);
                              setFormError(null);
                            }}
                            placeholder="e.g. East Legon, Accra"
                          />
                          <p className="text-xs text-muted mt-1">
                            Delivery area: {siteConfig.deliveryAreas}
                          </p>
                        </div>
                      )}

                      <PaymentSelector
                        paymentMethod={paymentMethod}
                        onChangeMethod={(m) => {
                          setPaymentMethod(m);
                          setFormError(null);
                        }}
                        paymentReference={paymentReference}
                        onChangeReference={setPaymentReference}
                        allowCashOnDelivery={deliveryLocationRequired}
                      />
                    </div>

                    {formError && (
                      <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700" role="alert">
                        {formError}
                      </div>
                    )}

                    <div className="space-y-2 py-4 border-t border-b border-border mb-5 text-sm">
                      <div className="flex justify-between text-muted tabular-nums">
                        <span>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
                        <span>{siteConfig.currency}{total}</span>
                      </div>
                      {exclusiveBulkDelivery && (
                        <div className="flex justify-between text-forest font-medium">
                          <span>Delivery Package</span>
                          <span>Exclusive (10+ printed)</span>
                        </div>
                      )}
                      <div className="flex justify-between items-center pt-2 border-t border-border">
                        <span className="font-semibold text-ink text-base">Total</span>
                        <span className="font-sans font-bold text-2xl text-ink tabular-nums">
                          {siteConfig.currency}{total}
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full btn-primary py-3.5 text-sm sm:text-base font-semibold"
                    >
                      Generate Payment Invoice
                    </button>
                    <p className="text-[11px] text-center text-muted mt-2.5">
                      Generates your printable invoice before opening WhatsApp for Author confirmation.
                    </p>
                  </form>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
