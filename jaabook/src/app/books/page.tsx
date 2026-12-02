"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookCard } from "@/components/BookCard";
import { ComingSoonCard, ComingSoonSection } from "@/components/ComingSoonSection";
import { getAvailableBooks, getComingSoonBooks } from "@/lib/books";
import type { Book } from "@/types/book";

const FORMAT_OPTIONS = [
  { value: "all", label: "All Formats" },
  { value: "physical", label: "Printed" },
  { value: "digital", label: "PDF" },
] as const;

function BooksCatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const initialQuery = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedFilter, setSelectedFilter] = useState<"all" | "physical" | "digital">("all");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "business" | "gospel" | "children">(
    initialCategory === "business" || initialCategory === "gospel" || initialCategory === "children"
      ? initialCategory
      : "all"
  );

  useEffect(() => {
    const cat = searchParams.get("category");
    const q = searchParams.get("q");
    if (cat === "business" || cat === "gospel" || cat === "children") {
      setSelectedCategory(cat);
    } else if (!cat) {
      setSelectedCategory("all");
    }
    if (q !== null) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  const [availableBooks] = useState<Book[]>(() => getAvailableBooks());
  const [comingSoonBooks] = useState<Book[]>(() => getComingSoonBooks());

  const categoryOptions = useMemo(() => {
    const businessCount = availableBooks.filter((b) => b.category === "business").length;
    const gospelCount = availableBooks.filter((b) => b.category === "gospel").length;
    return [
      { value: "all", label: `All Books (${availableBooks.length})` },
      { value: "business", label: `Business (${businessCount})` },
      { value: "gospel", label: `Gospel (${gospelCount})` },
      { value: "children", label: `Children's Coming Soon (${comingSoonBooks.length})` },
    ] as const;
  }, [availableBooks, comingSoonBooks.length]);

  const filteredAvailableBooks = useMemo(() => {
    if (selectedCategory === "children") return [];

    let result = availableBooks;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.description.toLowerCase().includes(query)
      );
    }

    if (selectedFilter === "physical") {
      result = result.filter((book) => book.format === "physical" || book.format === "both");
    } else if (selectedFilter === "digital") {
      result = result.filter((book) => book.format === "digital" || book.format === "both");
    }

    if (selectedCategory !== "all") {
      result = result.filter((book) => book.category === selectedCategory);
    }

    return result;
  }, [availableBooks, searchQuery, selectedFilter, selectedCategory]);

  const filteredComingSoonBooks = useMemo(() => {
    if (selectedCategory !== "all" && selectedCategory !== "children") return [];

    let result = comingSoonBooks;
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.description.toLowerCase().includes(query)
      );
    }
    return result;
  }, [comingSoonBooks, searchQuery, selectedCategory]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedFilter !== "all" ||
    selectedCategory !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedFilter("all");
    setSelectedCategory("all");
  };

  return (
    <section className="section bg-cream" aria-labelledby="books-heading">
      <div className="container-custom">
        <div className="mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-text mb-2">
            Bookstore Catalogue
          </p>
          <h1 id="books-heading" className="font-heading text-3xl sm:text-4xl font-bold text-ink mb-2">
            All Books
          </h1>
          <p className="text-muted max-w-2xl text-sm sm:text-base">
            Browse {availableBooks.length} Business &amp; Gospel books, plus {comingSoonBooks.length} upcoming Children&apos;s titles.
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <label htmlFor="book-search" className="sr-only">
                Search books
              </label>
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none"
                width={16}
                height={16}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                id="book-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, author, or topic..."
                className="w-full h-11 rounded-full border border-border bg-white pl-11 pr-4 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:border-forest"
              />
            </div>

            {selectedCategory !== "children" && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Format filter">
                {FORMAT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSelectedFilter(option.value)}
                    className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      selectedFilter === option.value
                        ? "bg-forest text-cream"
                        : "bg-white border border-border text-ink hover:border-ink"
                    }`}
                    aria-pressed={selectedFilter === option.value}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Collection filter">
              {categoryOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSelectedCategory(option.value)}
                  className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    selectedCategory === option.value
                      ? "bg-ink text-cream"
                      : "bg-white border border-border text-ink hover:border-ink"
                  }`}
                  aria-pressed={selectedCategory === option.value}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs sm:text-sm font-medium text-ink underline underline-offset-4 hover:text-forest cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        <p className="text-muted text-xs sm:text-sm font-medium mb-5 tabular-nums" aria-live="polite">
          {selectedCategory === "children"
            ? `Showing ${filteredComingSoonBooks.length} upcoming children's ${filteredComingSoonBooks.length === 1 ? "book" : "books"}`
            : `Showing ${filteredAvailableBooks.length} ${filteredAvailableBooks.length === 1 ? "book" : "books"}`}
        </p>

        {selectedCategory === "children" ? (
          filteredComingSoonBooks.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
              {filteredComingSoonBooks.map((book, index) => (
                <ComingSoonCard key={book.id} book={book} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-14 px-6 rounded-2xl bg-white border border-border">
              <p className="font-heading text-2xl font-bold text-ink mb-2">No upcoming books match</p>
              <p className="text-muted mb-6 text-sm">
                No upcoming children&apos;s books match &ldquo;{searchQuery}&rdquo;.
              </p>
              <button type="button" onClick={resetFilters} className="btn-outline text-sm">
                Reset filters
              </button>
            </div>
          )
        ) : (
          <>
            {filteredAvailableBooks.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-7" role="list" aria-label="Books">
                {filteredAvailableBooks.map((book, index) => (
                  <BookCard key={book.id} book={book} priority={index < 4} variantIndex={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-14 px-6 rounded-2xl bg-white border border-border">
                <p className="font-heading text-2xl font-bold text-ink mb-2">No books found</p>
                <p className="text-muted mb-6 text-sm">
                  {searchQuery
                    ? `No books match "${searchQuery}". Try another search or reset filters.`
                    : "No books available for the selected filters."}
                </p>
                <button type="button" onClick={resetFilters} className="btn-outline text-sm">
                  Reset filters
                </button>
              </div>
            )}

            {selectedCategory === "all" && filteredComingSoonBooks.length > 0 && (
              <ComingSoonSection books={filteredComingSoonBooks} compact />
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default function BooksPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1" role="main">
        <Suspense
          fallback={
            <div className="container-custom py-16 text-sm text-muted">
              Loading books...
            </div>
          }
        >
          <BooksCatalogContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
