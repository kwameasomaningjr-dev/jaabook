import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getBookBySlug, getAllBooks } from "@/lib/books";
import { BookDetail } from "./BookDetail";
import { siteConfig } from "@/config/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const books = getAllBooks();
  return books.filter((book) => book.available).map((book) => ({
    slug: book.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    return {
      title: "Book Not Found",
    };
  }

  return {
    title: book.title,
    description: book.description.slice(0, 160),
    openGraph: {
      title: `${book.title} | ${siteConfig.name}`,
      description: book.description.slice(0, 160),
      type: "website",
      images: book.coverImage ? [{ url: book.coverImage, alt: `Cover of ${book.title}` }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${book.title} | ${siteConfig.name}`,
      description: book.description.slice(0, 160),
      images: book.coverImage ? [book.coverImage] : [],
    },
  };
}

export default async function BookDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book || !book.available) {
    notFound();
  }

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1" role="main">
        <BookDetail book={book} />
      </main>
      <Footer />
    </>
  );
}