import books from "@/data/books.json";
import { siteConfig } from "@/config/site";
import type { Book } from "@/types/book";

export type { Book };

export function getBookPrice(
  book: Pick<Book, "format">,
  selectedFormat?: "physical" | "digital"
): number {
  const effectiveFormat =
    book.format === "both" ? selectedFormat || "physical" : book.format;
  return effectiveFormat === "digital"
    ? siteConfig.pricing.digital
    : siteConfig.pricing.physical;
}

export function getAllBooks(): Book[] {
  return books.books as Book[];
}

export function getAvailableBooks(): Book[] {
  return getAllBooks().filter((book) => book.available);
}

export function getComingSoonBooks(): Book[] {
  return getAllBooks().filter((book) => !book.available);
}

export function getBookBySlug(slug: string): Book | undefined {
  return getAllBooks().find((book) => book.slug === slug);
}

export function getFeaturedBooks(count = 4): Book[] {
  const availableWithCovers = getAvailableBooks().filter((book) =>
    Boolean(book.coverImage)
  );
  const business = availableWithCovers.filter((b) => b.category === "business");
  const gospel = availableWithCovers.filter((b) => b.category === "gospel");

  const balanced: Book[] = [];
  const maxLen = Math.max(business.length, gospel.length);
  for (let i = 0; i < maxLen && balanced.length < count; i++) {
    if (business[i] && balanced.length < count) balanced.push(business[i]);
    if (gospel[i] && balanced.length < count) balanced.push(gospel[i]);
  }
  return balanced;
}

export function getBooksByFormat(format: "physical" | "digital" | "both"): Book[] {
  return getAvailableBooks().filter(
    (book) => book.format === format || book.format === "both"
  );
}

export function searchBooks(query: string): Book[] {
  const lowercase = query.toLowerCase();
  return getAvailableBooks().filter(
    (book) =>
      book.title.toLowerCase().includes(lowercase) ||
      book.author.toLowerCase().includes(lowercase) ||
      book.description.toLowerCase().includes(lowercase)
  );
}
