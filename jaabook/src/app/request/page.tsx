"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PaymentSelector } from "@/components/PaymentSelector";
import { OrderInvoice } from "@/components/OrderInvoice";
import { getAvailableBooks } from "@/lib/books";
import {
  buildWhatsAppMessage,
  generateOrderReference,
  openWhatsApp,
} from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";
import type { Book, CartItem, OrderFormData, PaymentMethod } from "@/types/book";

export default function RequestBookPage() {
  const catalogBooks = useMemo(() => getAvailableBooks(), []);
  const [title, setTitle] = useState("");
  const [format, setFormat] = useState<"physical" | "digital">("physical");
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("momo");
  const [paymentReference, setPaymentReference] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [invoiceData, setInvoiceData] = useState<
    (OrderFormData & { referenceId: string; issuedAt: string }) | null
  >(null);
  const [submitted, setSubmitted] = useState(false);

  const isPhysical = format === "physical";
  const unitPrice =
    format === "digital" ? siteConfig.pricing.digital : siteConfig.pricing.physical;
  const totalPrice = unitPrice * quantity;
  const exclusiveBulkDelivery =
    isPhysical && quantity >= siteConfig.pricing.bulkDeliveryMinCopies;

  const requestItem: CartItem = useMemo(() => {
    const matched = catalogBooks.find(
      (b) => b.title.toLowerCase() === title.trim().toLowerCase()
    );
    const customBook: Book = matched ?? {
      id: "custom-title-request",
      slug: "custom-title-request",
      title: title.trim() || "Custom Book Request",
      author: "Jeremiah A.A",
      price: unitPrice,
      format: "both",
      coverImage: "",
      description: "Book order requested by title.",
      available: true,
      category: "business",
    };
    return {
      book: customBook,
      quantity,
      selectedFormat: format,
    };
  }, [catalogBooks, title, quantity, format, unitPrice]);

  function handleFormatChange(nextFormat: "physical" | "digital") {
    setFormat(nextFormat);
    if (nextFormat === "digital" && paymentMethod === "cod") {
      setPaymentMethod("momo");
    }
  }

  function handleGenerateInvoice(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim()) {
      setFormError("Please enter the book title you want to order or request.");
      return;
    }
    if (!name.trim()) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!phone.trim()) {
      setFormError("Please enter your phone or WhatsApp number.");
      return;
    }
    if (isPhysical && !deliveryLocation.trim()) {
      setFormError("Delivery location is required for printed copies.");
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
      deliveryLocation: isPhysical ? deliveryLocation.trim() : "",
      paymentMethod,
      paymentReference: paymentReference.trim(),
      referenceId: generateOrderReference(),
      issuedAt,
    });
  }

  function handleSendWhatsApp() {
    if (!invoiceData) return;
    const message = buildWhatsAppMessage([requestItem], invoiceData, {
      isTitleRequest: true,
    });
    openWhatsApp(message);
    setSubmitted(true);
  }

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1" role="main">
        <section className="section bg-cream" aria-labelledby="request-heading">
          <div className="container-custom">
            <div className="no-print max-w-3xl mx-auto mb-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-text mb-2">
                Custom Order &amp; Request
              </p>
              <h1 id="request-heading" className="font-heading text-3xl sm:text-4xl font-bold text-ink mb-2">
                Order a Book by Title
              </h1>
              <p className="text-muted text-sm sm:text-base leading-relaxed">
                Enter any book title of your choice below, select Printed ({siteConfig.currency}{siteConfig.pricing.physical}) or PDF ({siteConfig.currency}{siteConfig.pricing.digital}),
                generate your Auto-Invoice, and send the request to the Author on WhatsApp.
              </p>
            </div>

            {submitted ? (
              <div className="max-w-xl mx-auto p-8 text-center bg-forest text-cream rounded-2xl shadow-md">
                <h2 className="font-heading text-2xl font-bold text-cream mb-3">
                  Book Request Sent to WhatsApp
                </h2>
                <p className="text-cream/85 mb-6 text-sm sm:text-base leading-relaxed">
                  WhatsApp has been opened with invoice reference ({invoiceData?.referenceId}) for{" "}
                  <strong>{title.trim()}</strong>. Only the Author ({siteConfig.authorDisplay}) approves payment and confirms delivery.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setInvoiceData(null);
                      setTitle("");
                      setQuantity(1);
                      setPaymentReference("");
                    }}
                    className="btn-accent px-6 py-3 text-sm"
                  >
                    Request another book
                  </button>
                  <Link href="/books" className="btn border border-cream/30 text-cream hover:bg-cream/10 px-6 py-3 text-sm">
                    Browse all books
                  </Link>
                </div>
              </div>
            ) : invoiceData ? (
              <OrderInvoice
                items={[requestItem]}
                orderData={invoiceData}
                onPrint={() => window.print()}
                onSendWhatsApp={handleSendWhatsApp}
                onEdit={() => setInvoiceData(null)}
              />
            ) : (
              <form
                onSubmit={handleGenerateInvoice}
                className="max-w-3xl mx-auto bg-white border border-border rounded-2xl p-6 sm:p-8 space-y-6"
              >
                <div>
                  <label className="label" htmlFor="requested-title">
                    Book Title of Choice <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="requested-title"
                    type="text"
                    list="catalog-titles"
                    required
                    className="input text-sm"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      setFormError(null);
                    }}
                    placeholder="Type any book title or choose from suggestions..."
                  />
                  <datalist id="catalog-titles">
                    {catalogBooks.map((b) => (
                      <option key={b.id} value={b.title} />
                    ))}
                  </datalist>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <span id="request-format-label" className="label">
                      Format <span className="text-red-600">*</span>
                    </span>
                    <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-labelledby="request-format-label">
                      <button
                        type="button"
                        role="radio"
                        aria-checked={format === "physical"}
                        onClick={() => handleFormatChange("physical")}
                        className={`min-h-[48px] p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          format === "physical"
                            ? "bg-cream-light border-forest ring-2 ring-forest/20"
                            : "bg-white border-border hover:border-ink"
                        }`}
                      >
                        <span className="block text-xs sm:text-sm font-semibold text-ink">
                          Printed Copy
                        </span>
                        <span className="block text-xs text-muted tabular-nums">
                          {siteConfig.currency}{siteConfig.pricing.physical}
                        </span>
                      </button>

                      <button
                        type="button"
                        role="radio"
                        aria-checked={format === "digital"}
                        onClick={() => handleFormatChange("digital")}
                        className={`min-h-[48px] p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          format === "digital"
                            ? "bg-cream-light border-forest ring-2 ring-forest/20"
                            : "bg-white border-border hover:border-ink"
                        }`}
                      >
                        <span className="block text-xs sm:text-sm font-semibold text-ink">
                          PDF Copy
                        </span>
                        <span className="block text-xs text-muted tabular-nums">
                          {siteConfig.currency}{siteConfig.pricing.digital}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="label" htmlFor="request-quantity">
                      Quantity <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="request-quantity"
                      type="number"
                      min={1}
                      max={99}
                      required
                      className="input text-sm tabular-nums"
                      value={quantity}
                      onChange={(e) => {
                        const parsed = Number.parseInt(e.target.value, 10);
                        setQuantity(
                          Number.isFinite(parsed)
                            ? Math.min(99, Math.max(1, parsed))
                            : 1
                        );
                      }}
                    />
                    {exclusiveBulkDelivery && (
                      <p className="text-xs text-forest font-medium mt-1">
                        Exclusive delivery package unlocked (above 10 printed copies)!
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label" htmlFor="req-name">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="req-name"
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
                    <label className="label" htmlFor="req-phone">
                      Phone / WhatsApp Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="req-phone"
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
                </div>

                {isPhysical && (
                  <div>
                    <label className="label" htmlFor="req-location">
                      Delivery Location <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="req-location"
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
                  allowCashOnDelivery={isPhysical}
                />

                {formError && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700" role="alert">
                    {formError}
                  </div>
                )}

                <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs text-muted">Estimated Total</span>
                    <span className="font-sans font-bold text-2xl text-ink tabular-nums">
                      {siteConfig.currency}{totalPrice}
                    </span>
                  </div>
                  <button
                    type="submit"
                    className="btn-primary px-7 py-3.5 text-sm sm:text-base font-semibold"
                  >
                    Generate Payment Invoice
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
