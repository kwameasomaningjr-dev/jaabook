"use client";

import { getComingSoonBooks } from "@/lib/books";
import { siteConfig } from "@/config/site";
import { BookCoverPlaceholder } from "@/components/BookCoverPlaceholder";
import type { Book } from "@/types/book";

interface ComingSoonSectionProps {
  books?: Book[];
  compact?: boolean;
}

export function ComingSoonCard({ book }: { book: Book }) {
  const notifyMessage = encodeURIComponent(
    `Hello ${siteConfig.name}, please notify me when "${book.title}" is available.`
  );

  return (
    <article className="card flex flex-col h-full bg-white">
      <div className="relative h-48 sm:h-52 overflow-hidden border-b border-cream-dark">
        <BookCoverPlaceholder
          title={book.title}
          author={book.author}
          category={book.category}
          badgeText="Coming Soon"
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="mb-3">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-brown-light/80 mb-1">
            Children&apos;s &amp; Education
          </span>
          <h3 className="font-heading font-bold text-base sm:text-lg text-brown mb-1 leading-snug">
            {book.title}
          </h3>
          <p className="text-xs sm:text-sm text-brown-light line-clamp-2 leading-relaxed">
            {book.description}
          </p>
        </div>

        <div className="mt-auto pt-3 border-t border-cream-dark">
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${notifyMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent w-full text-xs sm:text-sm font-semibold"
            aria-label={`Get notified on WhatsApp when ${book.title} releases`}
          >
            <svg className="w-4 h-4 shrink-0" width={16} height={16} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            Notify Me on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export function ComingSoonSection({ books, compact = false }: ComingSoonSectionProps) {
  const comingSoonBooks = books ?? getComingSoonBooks();

  if (comingSoonBooks.length === 0) return null;

  return (
    <section
      id="coming-soon"
      className={compact ? "mt-14 pt-10 border-t border-cream-dark" : "section bg-cream/70 border-t border-cream-dark"}
      aria-labelledby="coming-soon-heading"
    >
      <div className={compact ? "" : "container-custom"}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-baby-blue-light border border-baby-blue-dark/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brown mb-2">
              <span className="w-2 h-2 rounded-full bg-baby-blue-dark" aria-hidden="true" />
              Coming Soon
            </span>
            <h2 id="coming-soon-heading" className="font-heading text-2xl sm:text-3xl font-bold text-brown mb-1">
              Children&apos;s &amp; Education Books
            </h2>
            <p className="text-brown-light text-sm sm:text-base">
              Upcoming titles currently in preparation — tap below to be notified on WhatsApp when they launch.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {comingSoonBooks.map((book) => (
            <ComingSoonCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </section>
  );
}
