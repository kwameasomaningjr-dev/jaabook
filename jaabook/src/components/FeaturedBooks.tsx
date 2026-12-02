"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SpotlightGrid } from "@/components/motion/SpotlightGrid";
import { getAvailableBooks } from "@/lib/books";
import { BookCard } from "./BookCard";

const FILTER_TABS = [
  { id: "all", label: "All" },
  { id: "business", label: "Business" },
  { id: "gospel", label: "Gospel" },
  { id: "children", label: "Children's" },
] as const;

export function FeaturedBooks() {
  const [activeTab, setActiveTab] = useState<"all" | "business" | "gospel" | "children">("all");
  const availableBooks = useMemo(() => getAvailableBooks(), []);

  const displayedBooks = useMemo(() => {
    if (activeTab === "all") return availableBooks.slice(0, 8);
    return availableBooks.filter((b) => b.category === activeTab);
  }, [activeTab, availableBooks]);

  return (
    <section id="catalog" className="pb-12 pt-2 sm:pb-16" aria-labelledby="featured-heading">
      <ScrollReveal className="container-custom">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-8">
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-ink text-cream shadow-sm"
                    : "bg-white border border-border text-ink hover:border-ink"
                }`}
                aria-pressed={activeTab === tab.id}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Link
            href="/request"
            className="min-h-[40px] inline-flex items-center px-4 py-1.5 rounded-full bg-cream-dark text-xs sm:text-sm font-medium text-ink hover:bg-forest hover:text-cream hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
          >
            Order a book by title →
          </Link>
        </div>

        <div className="flex items-end justify-between mb-6 gap-4">
          <h2 id="featured-heading" className="font-heading text-2xl sm:text-3xl font-bold text-ink">
            {activeTab === "all"
              ? "Featured books"
              : activeTab === "business"
                ? "Business books"
                : activeTab === "gospel"
                  ? "Gospel books"
                  : "Children's & Education books"}
          </h2>
          <Link
            href={activeTab === "all" ? "/books" : `/books?category=${activeTab}`}
            className="link-underline text-xs sm:text-sm font-medium text-ink hover:text-forest transition-colors"
          >
            View all
          </Link>
        </div>

        <SpotlightGrid className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
          {displayedBooks.map((book, index) => (
            <BookCard key={book.slug} book={book} priority={index < 4} variantIndex={index} />
          ))}
        </SpotlightGrid>
      </ScrollReveal>
    </section>
  );
}
