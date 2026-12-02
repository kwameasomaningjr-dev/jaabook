"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Book } from "@/types/book";
import { siteConfig } from "@/config/site";
import { useCart } from "@/components/CartContext";
import { getAvailableBooks, getBookPrice } from "@/lib/books";
import { BookCard } from "@/components/BookCard";
import { BookCoverPlaceholder } from "@/components/BookCoverPlaceholder";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SpotlightGrid } from "@/components/motion/SpotlightGrid";
import { TiltCard } from "@/components/motion/TiltCard";

interface BookDetailProps {
  book: Book;
}

export function BookDetail({ book }: BookDetailProps) {
  const { addItem } = useCart();
  const [selectedFormat, setSelectedFormat] = useState<"physical" | "digital">(
    book.format === "digital" ? "digital" : "physical"
  );
  const [isAdded, setIsAdded] = useState(false);

  const effectiveFormat =
    book.format === "both" ? selectedFormat : book.format;
  const activePrice = getBookPrice(book, selectedFormat);

  const relatedBooks = getAvailableBooks()
    .filter((b) => b.slug !== book.slug)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (book.format === "both") {
      addItem(book, 1, selectedFormat);
    } else {
      addItem(book, 1);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 3000);
  };

  return (
    <article className="section bg-cream" aria-labelledby="book-title">
      <div className="container-custom">
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted">
            <li>
              <Link href="/" className="hover:text-ink transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/books" className="hover:text-ink transition-colors">
                Books
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink font-medium" aria-current="page">
              {book.title}
            </li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="max-w-xs sm:max-w-sm mx-auto">
              <TiltCard maxTilt={4} scale={1.01}>
                <div className="relative h-[380px] sm:h-[430px] rounded-xl overflow-hidden bg-white border border-border/75 shadow-xl">
                  {book.coverImage ? (
                    <Image
                      src={book.coverImage}
                      alt={`Cover of ${book.title} by ${book.author}`}
                      fill
                      className="object-contain p-2"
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
              </TiltCard>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-text mb-2">
              {book.category === "business"
                ? "Business & Leadership"
                : book.category === "gospel"
                  ? "Gospel & Faith"
                  : "Children's & Education"}
            </p>
            <h1 id="book-title" className="font-heading text-3xl sm:text-4xl font-bold text-ink mb-2">
              {book.title}
            </h1>

            <p className="text-muted text-sm mb-6">
              By <span className="font-semibold text-ink">{book.author}</span>
            </p>

            <div className="mb-6 p-5 bg-white rounded-2xl border border-border">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-muted font-semibold mb-1">
                    {effectiveFormat === "digital" ? "PDF Edition" : "Printed Copy"}
                  </span>
                  <span className="font-sans text-3xl font-bold text-ink tabular-nums">
                    {siteConfig.currency}{activePrice}
                  </span>
                  <p className="text-xs text-muted mt-1">
                    {effectiveFormat === "digital"
                      ? "Sent via WhatsApp after payment is confirmed"
                      : "Orders above 10 printed copies include exclusive delivery"}
                  </p>
                </div>

                <span className="badge badge-digital">Order via WhatsApp</span>
              </div>

              {book.format === "both" && (
                <div className="mt-5 pt-4 border-t border-border">
                  <span id="choose-format-label" className="label mb-2.5">
                    Select Format
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-labelledby="choose-format-label">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={selectedFormat === "physical"}
                      onClick={() => setSelectedFormat("physical")}
                      className={`min-h-[48px] p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedFormat === "physical"
                          ? "bg-cream-light border-forest ring-2 ring-forest/20"
                          : "bg-white border-border hover:border-ink"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-ink">Printed Copy</span>
                        <span className="text-sm font-bold text-ink tabular-nums">
                          {siteConfig.currency}{siteConfig.pricing.physical}
                        </span>
                      </div>
                      <span className="block text-xs text-muted mt-0.5">
                        Exclusive delivery above 10 copies
                      </span>
                    </button>

                    <button
                      type="button"
                      role="radio"
                      aria-checked={selectedFormat === "digital"}
                      onClick={() => setSelectedFormat("digital")}
                      className={`min-h-[48px] p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedFormat === "digital"
                          ? "bg-cream-light border-forest ring-2 ring-forest/20"
                          : "bg-white border-border hover:border-ink"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-ink">PDF Edition</span>
                        <span className="text-sm font-bold text-ink tabular-nums">
                          {siteConfig.currency}{siteConfig.pricing.digital}
                        </span>
                      </div>
                      <span className="block text-xs text-muted mt-0.5">
                        Sent on WhatsApp after payment
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mb-8">
              <h2 className="font-heading text-lg font-bold text-ink mb-2">About this book</h2>
              <p className="text-muted text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {book.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <MagneticButton className="flex-1">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="btn-primary w-full py-3.5 text-sm sm:text-base"
                  aria-label={`Add ${book.title} to cart for ${siteConfig.currency}${activePrice}`}
                >
                  {isAdded ? "Added to cart ✓" : `Add to cart — ${siteConfig.currency}${activePrice}`}
                </button>
              </MagneticButton>

              {isAdded ? (
                <Link href="/cart" className="btn-accent flex-1 py-3.5 text-sm sm:text-base">
                  Go to cart &amp; checkout →
                </Link>
              ) : (
                <Link href="/books" className="btn-outline flex-1 py-3.5 text-sm sm:text-base">
                  Continue shopping
                </Link>
              )}
            </div>

            <div className="border-t border-border pt-6">
              <ul className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-muted">
                <li>&bull; PDF ({siteConfig.currency}{siteConfig.pricing.digital}): sent via WhatsApp after payment</li>
                <li>&bull; Printed ({siteConfig.currency}{siteConfig.pricing.physical}): quality print edition</li>
                <li>&bull; Exclusive delivery above 10 printed copies</li>
                <li>&bull; Payment &amp; delivery confirmed on WhatsApp</li>
              </ul>
            </div>
          </div>
        </div>

        {relatedBooks.length > 0 && (
          <section className="mt-16 pt-12 border-t border-border" aria-labelledby="related-heading">
            <ScrollReveal>
              <div className="flex items-end justify-between mb-6">
                <h2 id="related-heading" className="font-heading text-2xl font-bold text-ink">
                  More by {book.author}
                </h2>
                <Link href="/books" className="link-underline text-xs sm:text-sm font-medium text-ink hover:text-forest">
                  View all
                </Link>
              </div>
              <SpotlightGrid className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
                {relatedBooks.map((related, idx) => (
                  <BookCard key={related.slug} book={related} variantIndex={idx} />
                ))}
              </SpotlightGrid>
            </ScrollReveal>
          </section>
        )}
      </div>
    </article>
  );
}
