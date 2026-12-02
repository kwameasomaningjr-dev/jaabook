"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/CartContext";
import { BookCoverPlaceholder } from "@/components/BookCoverPlaceholder";
import { siteConfig } from "@/config/site";
import type { Book } from "@/types/book";

interface BookCardProps {
  book: Book;
  priority?: boolean;
}

const CATEGORY_TEXT: Record<Book["category"], string> = {
  business: "Business",
  gospel: "Gospel",
  children: "Children's",
};

export function BookCard({ book, priority }: BookCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (book.format === "both") {
      addItem(book, 1, "physical");
    } else {
      addItem(book, 1);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const badgeClass =
    book.format === "digital"
      ? "badge badge-digital"
      : book.format === "physical"
        ? "badge badge-physical"
        : "badge badge-both";

  const formatLabel =
    book.format === "both"
      ? "Physical & Digital"
      : book.format.charAt(0).toUpperCase() + book.format.slice(1);

  return (
    <article className="card group flex flex-col h-full">
      <Link
        href={`/books/${book.slug}`}
        className="relative block h-52 sm:h-56 overflow-hidden bg-cream-light border-b border-cream-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-baby-blue-dark"
      >
        {book.coverImage ? (
          <Image
            src={book.coverImage}
            alt={`Cover of ${book.title}`}
            fill
            className="object-contain p-2.5 group-hover:scale-[1.03] transition-transform duration-200"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            priority={priority ?? false}
          />
        ) : (
          <BookCoverPlaceholder
            title={book.title}
            author={book.author}
            category={book.category}
          />
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className={badgeClass}>{formatLabel}</span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-brown-light/80">
            {CATEGORY_TEXT[book.category]}
          </span>
        </div>

        <div className="mb-3">
          <Link
            href={`/books/${book.slug}`}
            className="block group-hover:text-brown-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-baby-blue-dark rounded-xs"
          >
            <h3 className="font-heading font-bold text-base sm:text-lg text-brown mb-1 line-clamp-2 leading-snug">
              {book.title}
            </h3>
          </Link>
          <p className="text-xs font-medium text-brown-light mb-1.5">{book.author}</p>
          <p className="text-xs sm:text-sm text-brown-light line-clamp-2 leading-relaxed">
            {book.description}
          </p>
        </div>

        <div className="mt-auto pt-3 border-t border-cream-dark">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-heading font-bold text-brown text-lg sm:text-xl tabular-nums">
              {siteConfig.currency}{book.price}
            </span>
            <button
              type="button"
              onClick={handleAddToCart}
              className={`text-xs sm:text-sm px-3.5 py-2 ${added ? "btn-accent" : "btn-primary"}`}
              aria-label={added ? `${book.title} added to cart` : `Add ${book.title} to cart`}
            >
              {added ? "Added ✓" : "Add to Cart"}
            </button>
          </div>
          <Link
            href={`/books/${book.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brown-light hover:text-brown transition-colors"
          >
            View details
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
