"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart } from "@/components/CartContext";
import { BookCoverPlaceholder } from "@/components/BookCoverPlaceholder";
import { hasPhysicalBooks } from "@/lib/cart";
import { buildWhatsAppMessage, openWhatsApp } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";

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
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const deliveryLocationRequired = hasPhysicalBooks(cart);

  function handleSubmitWhatsApp(e: React.FormEvent) {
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
      setFormError("Delivery location is required for orders containing physical books.");
      return;
    }

    setFormError(null);

    const orderMessage = buildWhatsAppMessage(cart, {
      name: name.trim(),
      phone: phone.trim(),
      deliveryLocation: deliveryLocationRequired ? deliveryLocation.trim() : "",
    });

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
        <section className="section" aria-labelledby="cart-heading">
          <div className="container-custom">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-cream-dark pb-5">
              <div>
                <h1 id="cart-heading" className="font-heading text-3xl font-bold text-brown mb-1">
                  Shopping Cart
                </h1>
                <p className="text-brown-light text-sm tabular-nums" aria-live="polite">
                  {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
                </p>
              </div>
              <Link href="/books" className="text-sm font-semibold text-brown hover:text-brown-light">
                ← Continue Shopping
              </Link>
            </div>

            {formSubmitted ? (
              <div className="max-w-xl mx-auto p-8 text-center bg-brown text-cream rounded-2xl border border-baby-blue/30 shadow-md">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-baby-blue text-brown-dark mb-4">
                  <svg className="w-8 h-8" width={32} height={32} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <h2 className="font-heading text-2xl font-bold text-cream mb-3">
                  Order Ready on WhatsApp!
                </h2>
                <p className="text-cream/85 mb-6 text-sm sm:text-base leading-relaxed">
                  WhatsApp has been opened with your pre-filled order details. Send the message
                  to confirm payment and delivery with the author.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link href="/books" className="btn bg-cream text-brown hover:bg-cream-dark px-6 py-3">
                    Browse More Books
                  </Link>
                  <Link href="/" className="btn border border-baby-blue/40 text-cream hover:bg-cream/10 px-6 py-3">
                    Back to Home
                  </Link>
                </div>
              </div>
            ) : cart.length === 0 ? (
              <div className="max-w-lg mx-auto py-16 px-6 text-center bg-white rounded-2xl border border-cream-dark shadow-xs">
                <svg
                  className="w-14 h-14 mx-auto mb-4 text-brown-light/45"
                  width={56}
                  height={56}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4a2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <h2 className="font-heading text-2xl font-bold text-brown mb-2">
                  Your cart is empty
                </h2>
                <p className="text-brown-light text-sm mb-6">
                  Explore our collection of inspiring books and add your favorites to get started.
                </p>
                <Link href="/books" className="btn-primary px-6 py-3">
                  Browse Books
                </Link>
              </div>
            ) : (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  {cart.map((item) => {
                    const effectiveFormat =
                      item.book.format === "both"
                        ? item.selectedFormat || "physical"
                        : item.book.format;

                    return (
                      <div
                        key={`${item.book.id}-${item.selectedFormat || item.book.format}`}
                        className="bg-white border border-cream-dark rounded-xl p-4 sm:p-5 flex gap-4 shadow-xs"
                      >
                        <Link
                          href={`/books/${item.book.slug}`}
                          className="relative w-20 sm:w-24 aspect-[2/3] rounded-lg overflow-hidden bg-cream-light border border-cream-dark shrink-0"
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
                                className="font-heading font-bold text-base sm:text-lg text-brown hover:text-brown-light line-clamp-1"
                              >
                                {item.book.title}
                              </Link>
                              <p className="text-xs text-brown-light mt-0.5">
                                {item.book.author} •{" "}
                                <span className="capitalize font-semibold text-brown">{effectiveFormat}</span>
                              </p>
                            </div>
                            <span className="font-heading font-bold text-brown text-lg tabular-nums shrink-0">
                              {siteConfig.currency}{item.book.price * item.quantity}
                            </span>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <div className="inline-flex items-center border border-cream-dark rounded-lg bg-cream-light">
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
                                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-brown hover:bg-cream-dark/60 disabled:opacity-40 rounded-l-lg cursor-pointer"
                                  aria-label={`Decrease quantity of ${item.book.title}`}
                                >
                                  <svg className="w-4 h-4" width={16} height={16} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                  </svg>
                                </button>
                                <span className="px-3 text-sm font-semibold text-brown min-w-[2rem] text-center tabular-nums">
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
                                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-brown hover:bg-cream-dark/60 rounded-r-lg cursor-pointer"
                                  aria-label={`Increase quantity of ${item.book.title}`}
                                >
                                  <svg className="w-4 h-4" width={16} height={16} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                  </svg>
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
                                  className="input py-2 px-3 text-sm w-auto bg-white"
                                  aria-label={`Select format for ${item.book.title}`}
                                >
                                  <option value="physical">Physical</option>
                                  <option value="digital">Digital</option>
                                </select>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.book.id, item.selectedFormat)}
                              className="min-h-[44px] px-2 inline-flex items-center gap-1 text-xs font-semibold text-brown-light hover:text-red-700 transition-colors cursor-pointer"
                              aria-label={`Remove ${item.book.title} from cart`}
                            >
                              <svg className="w-4 h-4" width={16} height={16} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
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
                    onSubmit={handleSubmitWhatsApp}
                    className="bg-white border border-cream-dark rounded-2xl p-6 shadow-xs sticky top-24"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-cream-dark">
                      <h2 className="font-heading text-xl font-bold text-brown">
                        Order Summary &amp; Checkout
                      </h2>
                      <span className="badge badge-digital">WhatsApp</span>
                    </div>

                    <div className="mb-5 p-3 rounded-xl bg-baby-blue-light/60 border border-baby-blue-dark/40 text-xs text-brown leading-relaxed">
                      No online payment required. Fill in your details and send your order directly on WhatsApp.
                    </div>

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
                          <p className="text-xs text-brown-light mt-1">
                            Delivery area: {siteConfig.deliveryAreas}
                          </p>
                        </div>
                      )}
                    </div>

                    {formError && (
                      <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700" role="alert">
                        {formError}
                      </div>
                    )}

                    <div className="space-y-2 py-4 border-t border-b border-cream-dark mb-5 text-sm">
                      <div className="flex justify-between text-brown-light tabular-nums">
                        <span>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
                        <span>{siteConfig.currency}{total}</span>
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-cream-dark">
                        <span className="font-semibold text-brown text-base">Total</span>
                        <span className="font-heading font-bold text-2xl text-brown tabular-nums">
                          {siteConfig.currency}{total}
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full btn-whatsapp py-3.5 text-base font-semibold"
                    >
                      <svg className="w-5 h-5 shrink-0" width={20} height={20} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.67m-5.421 7.403h-.004a19.79 19.79 0 01-9.6-2.473 19.63 19.63 0 01-5.493-9.198 19.77 19.77 0 012.438-9.742 19.67 19.67 0 019.696-2.502c3.573.334 6.893 1.584 9.633 3.842 2.727 2.245 4.302 5.27 4.582 8.705.083 1.005-.157 1.99-.532 2.779a20.16 20.16 0 01-4.96 3.826c-1.746.808-3.64 1.35-5.628 1.486l-.078.002z" />
                      </svg>
                      Send Order on WhatsApp
                    </button>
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
