"use client";

import { getComingSoonBooks } from "@/lib/books";
import { siteConfig } from "@/config/site";
import { BookCoverPlaceholder } from "@/components/BookCoverPlaceholder";
import type { Book } from "@/types/book";

interface ComingSoonSectionProps {
  books?: Book[];
  compact?: boolean;
}

export function ComingSoonCard({
  book,
  index = 0,
}: {
  book: Book;
  index?: number;
}) {
  const notifyMessage = encodeURIComponent(
    `Hello ${siteConfig.name}, please notify me when "${book.title}" is available.`
  );

  return (
    <article className="group flex flex-col h-full min-w-0">
      <div className="relative h-48 sm:h-60 rounded-md overflow-hidden shadow-sm group-hover:shadow-lg group-hover:-translate-y-1 transition-all duration-200">
        <BookCoverPlaceholder
          title={book.title}
          author={book.author}
          category={book.category}
          variantIndex={index}
        />
      </div>

      <div className="pt-3 flex flex-col flex-1 min-w-0">
        <h3 className="font-sans font-semibold text-sm sm:text-[15px] text-ink line-clamp-1">
          {book.title}
        </h3>
        <p className="text-xs text-muted mt-0.5 mb-2.5 line-clamp-1">
          {book.author} &middot; Children&apos;s Series
        </p>

        <div className="mt-auto flex flex-col items-stretch sm:flex-row sm:items-center sm:justify-between gap-2">
          <span className="text-xs font-semibold text-forest uppercase tracking-wide">
            Coming soon
          </span>
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${notifyMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[38px] inline-flex items-center justify-center px-3.5 py-1.5 rounded-full border border-border bg-white text-xs font-medium text-ink hover:border-ink hover:bg-cream-dark transition-colors"
            aria-label={`Get notified on WhatsApp when ${book.title} releases`}
          >
            Notify me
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
      className={compact ? "mt-14 pt-10 border-t border-border" : "section"}
      aria-labelledby="coming-soon-heading"
    >
      <div className={compact ? "" : "container-custom"}>
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-text mb-1">
              Coming Soon
            </p>
            <h2 id="coming-soon-heading" className="font-heading text-2xl sm:text-3xl font-bold text-ink">
              Children&apos;s &amp; Education Series
            </h2>
          </div>
          <span className="text-xs text-muted hidden sm:inline">
            Tap &ldquo;Notify me&rdquo; for release updates
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {comingSoonBooks.map((book, index) => (
            <ComingSoonCard key={book.id} book={book} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
