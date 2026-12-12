"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookCard } from "@/components/BookCard";
import { SpotlightGrid } from "@/components/motion/SpotlightGrid";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { getAvailableBooks } from "@/lib/books";
import type { Book } from "@/types/book";

const BOOKS_PER_PAGE = 12;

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
  const [sortBy, setSortBy] = useState<"featured" | "title-asc" | "title-desc">("featured");
  const [currentPage, setCurrentPage] = useState(1);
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

  const categoryOptions = useMemo(() => {
    const businessCount = availableBooks.filter((b) => b.category === "business").length;
    const gospelCount = availableBooks.filter((b) => b.category === "gospel").length;
    const childrenCount = availableBooks.filter((b) => b.category === "children").length;
    return [
      { value: "all", label: `All Books (${availableBooks.length})` },
      { value: "business", label: `Business (${businessCount})` },
      { value: "gospel", label: `Gospel (${gospelCount})` },
      { value: "children", label: `Children's (${childrenCount})` },
    ] as const;
  }, [availableBooks]);

  const filteredBooks = useMemo(() => {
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

    if (sortBy === "title-asc") {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "title-desc") {
      result = [...result].sort((a, b) => b.title.localeCompare(a.title));
    }

    return result;
  }, [availableBooks, searchQuery, selectedFilter, selectedCategory, sortBy]);

  const sortLabel =
    sortBy === "title-asc"
      ? "Sort: Title A–Z"
      : sortBy === "title-desc"
        ? "Sort: Title Z–A"
        : "Sort: Featured";

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / BOOKS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * BOOKS_PER_PAGE;
  const paginatedBooks = useMemo(
    () => filteredBooks.slice(startIndex, startIndex + BOOKS_PER_PAGE),
    [filteredBooks, startIndex]
  );

  const goToPage = (page: number) => {
    const next = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(next);
    const heading = document.getElementById("books-heading");
    heading?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedFilter !== "all" ||
    selectedCategory !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedFilter("all");
    setSelectedCategory("all");
    setSortBy("featured");
    setCurrentPage(1);
  };

  return (
    <section className="section bg-cream" aria-labelledby="books-heading">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-text mb-2">
              Bookstore Catalogue
            </p>
            <h1 id="books-heading" className="font-heading text-3xl sm:text-4xl font-bold text-ink mb-2">
              All Books
            </h1>
            <p className="text-muted max-w-2xl text-sm sm:text-base">
              All {availableBooks.length} Business, Gospel, and Children&apos;s titles available in both Printed and PDF editions.
            </p>
          </div>
          <MagneticButton className="shrink-0">
            <Link href="/request" className="btn-primary text-xs sm:text-sm shrink-0">
              Order by title of choice
            </Link>
          </MagneticButton>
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
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search title, author, or topic..."
                className="w-full h-11 rounded-full border border-border bg-white pl-11 pr-4 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:border-forest transition-colors"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Format filter">
              {FORMAT_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setSelectedFilter(option.value);
                    setCurrentPage(1);
                  }}
                  className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                    selectedFilter === option.value
                      ? "bg-forest text-cream shadow-sm"
                      : "bg-white border border-border text-ink hover:border-ink"
                  }`}
                  aria-pressed={selectedFilter === option.value}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Collection filter">
              {categoryOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(option.value);
                    setCurrentPage(1);
                  }}
                  className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                    selectedCategory === option.value
                      ? "bg-ink text-cream shadow-sm"
                      : "bg-white border border-border text-ink hover:border-ink"
                  }`}
                  aria-pressed={selectedCategory === option.value}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <DropdownMenu
                label={sortLabel}
                align="right"
                openOnHover={false}
                triggerClassName="px-3.5 py-2 rounded-full bg-white border border-border text-xs sm:text-sm font-medium hover:border-ink"
                items={[
                  {
                    label: "Featured order",
                    active: sortBy === "featured",
                    onClick: () => {
                      setSortBy("featured");
                      setCurrentPage(1);
                    },
                  },
                  {
                    label: "Title (A–Z)",
                    active: sortBy === "title-asc",
                    onClick: () => {
                      setSortBy("title-asc");
                      setCurrentPage(1);
                    },
                  },
                  {
                    label: "Title (Z–A)",
                    active: sortBy === "title-desc",
                    onClick: () => {
                      setSortBy("title-desc");
                      setCurrentPage(1);
                    },
                  },
                ]}
              />

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="link-underline text-xs sm:text-sm font-medium text-ink hover:text-forest cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </div>

        <p className="text-muted text-xs sm:text-sm font-medium mb-5 tabular-nums" aria-live="polite">
          {filteredBooks.length === 0
            ? "Showing 0 books"
            : `Showing ${startIndex + 1}–${Math.min(startIndex + BOOKS_PER_PAGE, filteredBooks.length)} of ${filteredBooks.length} ${filteredBooks.length === 1 ? "book" : "books"} (Page ${safePage} of ${totalPages})`}
        </p>

        {filteredBooks.length > 0 ? (
          <>
            <SpotlightGrid
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-7"
              role="list"
              ariaLabel="Books"
            >
              {paginatedBooks.map((book, index) => (
                <BookCard key={book.id} book={book} priority={index < 4} variantIndex={startIndex + index} />
              ))}
            </SpotlightGrid>

            {totalPages > 1 && (
              <nav
                className="mt-10 flex flex-wrap items-center justify-center gap-2"
                aria-label="Books pagination"
              >
                <button
                  type="button"
                  onClick={() => goToPage(safePage - 1)}
                  disabled={safePage === 1}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-border bg-white text-ink hover:border-ink disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  ← Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => goToPage(pageNum)}
                    aria-current={pageNum === safePage ? "page" : undefined}
                    className={`min-w-[40px] min-h-[40px] px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium tabular-nums transition-all cursor-pointer ${
                      pageNum === safePage
                        ? "bg-ink text-cream shadow-sm"
                        : "bg-white border border-border text-ink hover:border-ink"
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => goToPage(safePage + 1)}
                  disabled={safePage === totalPages}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-border bg-white text-ink hover:border-ink disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  Next →
                </button>
              </nav>
            )}
          </>
        ) : (
          <div className="text-center py-14 px-6 rounded-2xl bg-white border border-border">
            <p className="font-heading text-2xl font-bold text-ink mb-2">No books found</p>
            <p className="text-muted mb-6 text-sm">
              {searchQuery
                ? `No catalog books match "${searchQuery}". You can request any title directly.`
                : "No books available for the selected filters."}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" onClick={resetFilters} className="btn-outline text-sm">
                Reset filters
              </button>
              <Link href="/request" className="btn-primary text-sm">
                Order by title of choice
              </Link>
            </div>
          </div>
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
