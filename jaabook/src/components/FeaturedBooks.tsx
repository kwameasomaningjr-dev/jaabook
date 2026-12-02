"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { getAvailableBooks, getComingSoonBooks } from "@/lib/books";
import { BookCard } from "./BookCard";
import { ComingSoonCard } from "./ComingSoonSection";

const FILTER_TABS = [
  { id: "all", label: "All" },
  { id: "business", label: "Business" },
  { id: "gospel", label: "Gospel" },
  { id: "children", label: "Children's (Coming Soon)" },
] as const;

export function FeaturedBooks() {
  const [activeTab, setActiveTab] = useState<"all" | "business" | "gospel" | "children">("all");
  const availableBooks = useMemo(() => getAvailableBooks(), []);
  const comingSoonBooks = useMemo(() => getComingSoonBooks(), []);

  const displayedBooks = useMemo(() => {
    if (activeTab === "all") return availableBooks.slice(0, 8);
    if (activeTab === "business") return availableBooks.filter((b) => b.category === "business");
    if (activeTab === "gospel") return availableBooks.filter((b) => b.category === "gospel");
    return [];
  }, [activeTab, availableBooks]);

  return (
    <section id="catalog" className="pb-12 pt-2 sm:pb-16" aria-labelledby="featured-heading">
      <div className="container-custom">
        <div className="flex flex-wrap items-center gap-2 pb-8">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-ink text-cream"
                  : "bg-white border border-border text-ink hover:border-ink"
              }`}
              aria-pressed={activeTab === tab.id}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-end justify-between mb-6 gap-4">
          <h2 id="featured-heading" className="font-heading text-2xl sm:text-3xl font-bold text-ink">
            {activeTab === "all"
              ? "Featured releases"
              : activeTab === "business"
                ? "Business books"
                : activeTab === "gospel"
                  ? "Gospel books"
                  : "Children's books (Coming soon)"}
          </h2>
          <Link
            href={activeTab === "all" ? "/books" : `/books?category=${activeTab}`}
            className="text-xs sm:text-sm font-medium text-ink underline underline-offset-4 hover:text-forest transition-colors"
          >
            View all
          </Link>
        </div>

        {activeTab === "children" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {comingSoonBooks.map((book, index) => (
              <ComingSoonCard key={book.id} book={book} index={index} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
            {displayedBooks.map((book, index) => (
              <BookCard key={book.slug} book={book} priority={index < 4} variantIndex={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
