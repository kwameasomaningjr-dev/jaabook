"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Book } from "@/types/book";
import { siteConfig } from "@/config/site";
import { useCart } from "@/components/CartContext";
import { getAvailableBooks } from "@/lib/books";
import { BookCard } from "@/components/BookCard";
import { BookCoverPlaceholder } from "@/components/BookCoverPlaceholder";

interface BookDetailProps {
  book: Book;
}

export function BookDetail({ book }: BookDetailProps) {
  const { addItem } = useCart();
  const [selectedFormat, setSelectedFormat] = useState<"physical" | "digital">("physical");
  const [isAdded, setIsAdded] = useState(false);

  const relatedBooks = getAvailableBooks()
    .filter((b) => b.slug !== book.slug)
    .slice(0, 3);

  const handleAddToCart = () => {
    if (book.format === "both") {
      addItem(book, 1, selectedFormat);
    } else {
      addItem(book, 1);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 3000);
  };

  const formatLabel =
    book.format === "both"
      ? "Physical & Digital"
      : book.format.charAt(0).toUpperCase() + book.format.slice(1);
  const badgeClass =
    book.format === "physical"
      ? "badge-physical"
      : book.format === "digital"
        ? "badge-digital"
        : "badge-both";

  return (
    <article className="section bg-white" aria-labelledby="book-title">
      <div className="container-custom">
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-brown-light">
            <li>
              <Link href="/" className="hover:text-brown transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/books" className="hover:text-brown transition-colors">
                Books
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-brown font-semibold" aria-current="page">
              {book.title}
            </li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="max-w-xs sm:max-w-sm mx-auto">
              <div className="relative h-[380px] sm:h-[420px] rounded-2xl overflow-hidden bg-cream-light border border-cream-dark shadow-md">
                {book.coverImage ? (
                  <Image
                    src={book.coverImage}
                    alt={`Cover of ${book.title} by ${book.author}`}
                    fill
                    className="object-contain p-3"
                    priority
                    sizes="(max-width: 1024px) 360px, 384px"
                  />
                ) : (
                  <BookCoverPlaceholder
                    title={book.title}
                    author={book.author}
                    category={book.category}
                  />
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className={`badge ${badgeClass}`}>{formatLabel}</span>
                <span className="text-sm text-brown-light">
                  {book.format === "both"
                    ? "Available in physical & digital formats"
                    : `Available as ${book.format} edition`}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h1 id="book-title" className="font-heading text-3xl sm:text-4xl font-bold text-brown mb-2">
              {book.title}
            </h1>

            <p className="text-brown-light mb-6">
              By <span className="font-semibold text-brown">{book.author}</span>
            </p>

            <div className="mb-6 p-5 bg-cream rounded-2xl border border-cream-dark">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block text-xs uppercase tracking-wider text-brown-light font-semibold mb-1">
                    Price
                  </span>
                  <span className="font-heading text-3xl font-bold text-brown tabular-nums">
                    {siteConfig.currency}{book.price}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-baby-blue-light border border-baby-blue-dark/40 text-xs font-semibold text-brown">
                  <span className="w-2 h-2 rounded-full bg-baby-blue-dark" aria-hidden="true" />
                  Order via WhatsApp
                </span>
              </div>

              {book.format === "both" && (
                <div className="mt-5 pt-4 border-t border-cream-dark">
                  <span id="choose-format-label" className="label mb-2.5">
                    Choose Format
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-labelledby="choose-format-label">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={selectedFormat === "physical"}
                      onClick={() => setSelectedFormat("physical")}
                      className={`min-h-[48px] p-3.5 rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-baby-blue-dark ${
                        selectedFormat === "physical"
                          ? "bg-white border-brown ring-2 ring-baby-blue-dark shadow-xs"
                          : "bg-white/70 border-cream-dark hover:border-baby-blue-dark"
                      }`}
                    >
                      <span className="block text-sm font-bold text-brown">Physical Book</span>
                      <span className="block text-xs text-brown-light mt-0.5">
                        Delivered to your location
                      </span>
                    </button>

                    <button
                      type="button"
                      role="radio"
                      aria-checked={selectedFormat === "digital"}
                      onClick={() => setSelectedFormat("digital")}
                      className={`min-h-[48px] p-3.5 rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-baby-blue-dark ${
                        selectedFormat === "digital"
                          ? "bg-white border-brown ring-2 ring-baby-blue-dark shadow-xs"
                          : "bg-white/70 border-cream-dark hover:border-baby-blue-dark"
                      }`}
                    >
                      <span className="block text-sm font-bold text-brown">Digital (PDF / eBook)</span>
                      <span className="block text-xs text-brown-light mt-0.5">
                        Sent directly after confirmation
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mb-8">
              <h2 className="font-heading text-xl font-bold text-brown mb-2.5">Description</h2>
              <p className="text-brown-light leading-relaxed whitespace-pre-line">
                {book.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 mb-8">
              <button
                type="button"
                onClick={handleAddToCart}
                className="btn-primary flex-1 py-3.5 text-base min-h-[48px]"
                aria-label={`Add ${book.title} to cart for ${siteConfig.currency}${book.price}`}
              >
                {isAdded ? (
                  <>
                    <svg className="w-5 h-5 shrink-0" width={20} height={20} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 shrink-0" width={20} height={20} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4a2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    Add to Cart
                  </>
                )}
              </button>

              {isAdded ? (
                <Link href="/cart" className="btn-accent flex-1 py-3.5 text-base min-h-[48px]">
                  Go to Cart &amp; Checkout →
                </Link>
              ) : (
                <Link href="/books" className="btn-outline flex-1 py-3.5 text-base min-h-[48px]">
                  Continue Shopping
                </Link>
              )}
            </div>

            <div className="border-t border-cream-dark pt-6">
              <h3 className="font-heading text-lg font-semibold text-brown mb-4">
                Why Readers Love This Book
              </h3>
              <ul className="grid sm:grid-cols-2 gap-3 text-sm text-brown-light">
                <li className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-baby-blue-light border border-baby-blue-dark/40 text-brown shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5" width={14} height={14} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>Practical wisdom for everyday life</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-baby-blue-light border border-baby-blue-dark/40 text-brown shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5" width={14} height={14} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>Written from real experience and research</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-baby-blue-light border border-baby-blue-dark/40 text-brown shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5" width={14} height={14} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>Easy to read and understand</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-baby-blue-light border border-baby-blue-dark/40 text-brown shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5" width={14} height={14} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>Order via WhatsApp, pay on delivery</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {relatedBooks.length > 0 && (
          <section className="mt-16 pt-12 border-t border-cream-dark" aria-labelledby="related-heading">
            <div className="flex items-center justify-between mb-6">
              <h2 id="related-heading" className="font-heading text-2xl font-bold text-brown">
                More Books by {book.author}
              </h2>
              <Link href="/books" className="text-sm font-semibold text-brown hover:text-brown-light">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedBooks.map((related) => (
                <BookCard key={related.slug} book={related} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
