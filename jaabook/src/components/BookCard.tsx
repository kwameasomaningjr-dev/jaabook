"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/CartContext";
import { BookCoverPlaceholder } from "@/components/BookCoverPlaceholder";
import { TiltCard } from "@/components/motion/TiltCard";
import { siteConfig } from "@/config/site";
import type { Book } from "@/types/book";

interface BookCardProps {
  book: Book;
  priority?: boolean;
  variantIndex?: number;
}

export function BookCard({ book, priority, variantIndex = 0 }: BookCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (book.format === "both") {
      addItem(book, 1, "physical");
    } else {
      addItem(book, 1);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const priceDisplay =
    book.format === "both"
      ? `${siteConfig.currency}${siteConfig.pricing.digital}–${siteConfig.pricing.physical}`
      : book.format === "digital"
        ? `${siteConfig.currency}${siteConfig.pricing.digital}`
        : `${siteConfig.currency}${siteConfig.pricing.physical}`;

  return (
    <article
      data-spotlight-card
      className="spotlight-card group flex flex-col h-full min-w-0 rounded-xl border border-border/80 bg-white/75 p-2.5 sm:p-3 shadow-xs hover:bg-white hover:shadow-md transition-[background-color,box-shadow] duration-200"
    >
      <TiltCard maxTilt={5} scale={1.015}>
        <Link
          href={`/books/${book.slug}`}
          className="relative block h-48 sm:h-64 rounded-lg overflow-hidden bg-white shadow-xs group-hover:shadow-lg transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
        >
          {book.coverImage ? (
            <Image
              src={book.coverImage}
              alt={`Cover of ${book.title}`}
              fill
              className="object-contain p-1.5 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              priority={priority ?? false}
            />
          ) : (
            <BookCoverPlaceholder
              title={book.title}
              author={book.author}
              category={book.category}
              variantIndex={variantIndex}
            />
          )}
        </Link>
      </TiltCard>

      <div className="pt-3 flex flex-col flex-1 min-w-0">
        <Link
          href={`/books/${book.slug}`}
          className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-xs"
        >
          <h3 className="font-sans font-semibold text-sm sm:text-[15px] text-ink group-hover:text-forest transition-colors line-clamp-1">
            {book.title}
          </h3>
        </Link>
        <p className="text-xs text-muted mt-0.5 mb-2.5 line-clamp-1">
          {book.author} &middot;{" "}
          {book.format === "both"
            ? "PDF & Print"
            : book.format === "digital"
              ? "PDF Copy"
              : "Printed"}
        </p>

        <div className="mt-auto flex flex-col items-stretch sm:flex-row sm:items-center sm:justify-between gap-2">
          <span className="font-sans font-bold text-sm text-ink tabular-nums">
            {priceDisplay}
          </span>
          <button
            type="button"
            onClick={handleAddToCart}
            className={`w-full sm:w-auto min-h-[38px] px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
              added
                ? "bg-forest text-cream"
                : "bg-ink text-cream hover:bg-forest"
            }`}
            aria-label={added ? `${book.title} added to cart` : `Add ${book.title} to cart`}
          >
            {added ? "Added ✓" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
