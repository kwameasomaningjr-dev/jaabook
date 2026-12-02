"use client";

import Link from "next/link";
import { getFeaturedBooks } from "@/lib/books";
import { BookCard } from "./BookCard";

export function FeaturedBooks() {
  const books = getFeaturedBooks(4);

  return (
    <section className="section bg-white" aria-labelledby="featured-heading">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 gap-4">
          <div>
            <h2 id="featured-heading" className="font-heading text-2xl sm:text-3xl font-bold text-brown mb-1">
              Featured Books
            </h2>
            <p className="text-brown-light text-sm sm:text-base">
              Handpicked Business &amp; Gospel titles ready for WhatsApp ordering
            </p>
          </div>
          <Link
            href="/books"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brown hover:text-brown-light transition-colors"
          >
            View all books <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {books.map((book, index) => (
            <BookCard key={book.slug} book={book} priority={index < 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
