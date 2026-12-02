"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getFeaturedBooks } from "@/lib/books";

export function Hero() {
  const featuredBooks = getFeaturedBooks(3);

  return (
    <section
      className="relative overflow-hidden bg-cream border-b border-cream-dark"
      aria-labelledby="hero-heading"
    >
      <div className="container-custom py-8 sm:py-12 lg:py-14">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-baby-blue-light border border-baby-blue-dark/50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-brown mb-4">
              <span className="w-2 h-2 rounded-full bg-baby-blue-dark" aria-hidden="true" />
              Physical &amp; Digital Books
            </span>
            <h1
              id="hero-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brown mb-4 leading-tight text-balance"
            >
              Discover Books That Inspire &amp; Transform
            </h1>
            <p className="text-brown-light text-base sm:text-lg mb-6 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Practical, research-backed books by Jeremiah A.A. spanning leadership,
              business strategy, and faith. Order directly via WhatsApp — no accounts required.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link href="/books" className="btn-primary px-6 py-3 text-base">
                Browse Books
                <svg className="w-5 h-5 shrink-0" width={20} height={20} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20${siteConfig.name}%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20books.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp px-6 py-3 text-base"
              >
                <svg className="w-5 h-5 shrink-0" width={20} height={20} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.67m-5.421 7.403h-.004a19.79 19.79 0 01-9.6-2.473 19.63 19.63 0 01-5.493-9.198 19.77 19.77 0 012.438-9.742 19.67 19.67 0 019.696-2.502c3.573.334 6.893 1.584 9.633 3.842 2.727 2.245 4.302 5.27 4.582 8.705.083 1.005-.157 1.99-.532 2.779a20.16 20.16 0 01-4.96 3.826c-1.746.808-3.64 1.35-5.628 1.486l-.078.002z" />
                </svg>
                WhatsApp Us
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-medium text-brown-light">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-baby-blue-dark" aria-hidden="true" />
                No accounts needed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-baby-blue-dark" aria-hidden="true" />
                Pay on delivery / WhatsApp
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-baby-blue-dark" aria-hidden="true" />
                {siteConfig.deliveryAreas}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div
              className="absolute -inset-3 rounded-3xl bg-baby-blue/30 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-3 gap-3 max-w-md mx-auto lg:max-w-none">
              {featuredBooks.map((book) => (
                <Link
                  key={book.id}
                  href={`/books/${book.slug}`}
                  className="group block rounded-xl overflow-hidden bg-white border border-cream-dark hover:border-baby-blue-dark shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-baby-blue-dark"
                >
                  <div className="relative h-36 sm:h-44 bg-cream-light overflow-hidden p-1.5">
                    <Image
                      src={book.coverImage}
                      alt={`Cover of ${book.title}`}
                      fill
                      className="object-contain p-1 group-hover:scale-105 transition-transform duration-200"
                      sizes="(max-width: 1024px) 30vw, 160px"
                      priority
                    />
                  </div>
                  <div className="p-2 bg-white border-t border-cream-dark">
                    <p className="text-xs font-semibold text-brown line-clamp-1">{book.title}</p>
                    <p className="text-xs font-bold text-brown-light tabular-nums mt-0.5">
                      {siteConfig.currency}{book.price}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
