"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookCard } from "@/components/BookCard";
import { ComingSoonCard, ComingSoonSection } from "@/components/ComingSoonSection";
import { getAvailableBooks, getComingSoonBooks } from "@/lib/books";
import type { Book } from "@/types/book";

const FORMAT_OPTIONS = [
  { value: "all", label: "All Formats" },
  { value: "physical", label: "Physical" },
  { value: "digital", label: "Digital" },
] as const;

export default function BooksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"all" | "physical" | "digital">("all");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "business" | "gospel" | "children">("all");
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
    <>
      <Header />
      <main id="main-content" className="flex-1" role="main">
        <section className="section bg-white" aria-labelledby="books-heading">
          <div className="container-custom">
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-baby-blue-light border border-baby-blue-dark/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brown mb-2.5">
                Book Catalogue
              </span>
              <h1 id="books-heading" className="font-heading text-3xl sm:text-4xl font-bold text-brown mb-2">
                All Books
              </h1>
              <p className="text-brown-light max-w-2xl mx-auto text-sm sm:text-base">
                Browse {availableBooks.length} available Business &amp; Gospel titles, plus {comingSoonBooks.length} upcoming Children&apos;s &amp; Education books.
              </p>
            </div>

            <div className="max-w-4xl mx-auto mb-8 p-4 sm:p-5 rounded-2xl bg-cream border border-cream-dark">
              <div className="space-y-4">
                <div>
                  <label htmlFor="book-search" className="label">
                    Search Books
                  </label>
                  <div className="relative">
                    <svg
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-brown-light pointer-events-none"
                      width={20}
                      height={20}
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
                      placeholder="Search by title, author, or topic..."
                      className="input pl-11 pr-4"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <div>
                    <span id="category-filter-label" className="label">
                      Collection
                    </span>
                    <div className="flex flex-wrap gap-2" role="group" aria-labelledby="category-filter-label">
                      {categoryOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setSelectedCategory(option.value)}
                          className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-baby-blue-dark ${
                            selectedCategory === option.value
                              ? "bg-baby-blue text-brown-dark border border-baby-blue-dark font-semibold shadow-xs"
                              : "bg-white border border-cream-dark text-brown hover:border-baby-blue-dark hover:bg-cream-light"
                          }`}
                          aria-pressed={selectedCategory === option.value}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {selectedCategory !== "children" && (
                    <div>
                      <span id="format-filter-label" className="label">
                        Format
                      </span>
                      <div className="flex flex-wrap gap-2" role="group" aria-labelledby="format-filter-label">
                        {FORMAT_OPTIONS.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setSelectedFilter(option.value)}
                            className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-baby-blue-dark ${
                              selectedFilter === option.value
                                ? "bg-brown text-cream border border-baby-blue/60 shadow-xs"
                                : "bg-white border border-cream-dark text-brown hover:border-baby-blue-dark hover:bg-cream-light"
                            }`}
                            aria-pressed={selectedFilter === option.value}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="text-brown-light text-sm font-medium tabular-nums" aria-live="polite">
                {selectedCategory === "children"
                  ? `Showing ${filteredComingSoonBooks.length} upcoming children's ${filteredComingSoonBooks.length === 1 ? "book" : "books"}`
                  : `Showing ${filteredAvailableBooks.length} ${filteredAvailableBooks.length === 1 ? "book" : "books"}`}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-[44px] px-3 text-sm font-semibold text-brown hover:text-brown-light underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-baby-blue-dark rounded-md"
                >
                  Clear filters
                </button>
              )}
            </div>

            {selectedCategory === "children" ? (
              filteredComingSoonBooks.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                  {filteredComingSoonBooks.map((book) => (
                    <ComingSoonCard key={book.id} book={book} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-14 px-6 rounded-2xl bg-cream/60 border border-cream-dark">
                  <p className="font-heading text-2xl font-bold text-brown mb-2">No upcoming books match</p>
                  <p className="text-brown-light mb-6">
                    No upcoming children&apos;s books match &ldquo;{searchQuery}&rdquo;.
                  </p>
                  <button type="button" onClick={resetFilters} className="btn-outline">
                    Reset Filters
                  </button>
                </div>
              )
            ) : (
              <>
                {filteredAvailableBooks.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5" role="list" aria-label="Books">
                    {filteredAvailableBooks.map((book, index) => (
                      <BookCard key={book.id} book={book} priority={index < 4} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-14 px-6 rounded-2xl bg-cream/60 border border-cream-dark">
                    <p className="font-heading text-2xl font-bold text-brown mb-2">No books found</p>
                    <p className="text-brown-light mb-6">
                      {searchQuery
                        ? `No books match "${searchQuery}". Try a different search term or reset filters.`
                        : "No books available for the selected filters."}
                    </p>
                    <button type="button" onClick={resetFilters} className="btn-outline">
                      Reset Filters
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
      </main>
      <Footer />
    </>
  );
}
