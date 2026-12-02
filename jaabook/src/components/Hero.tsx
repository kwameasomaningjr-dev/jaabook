"use client";

import Image from "next/image";
import Link from "next/link";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { SpotlightGrid } from "@/components/motion/SpotlightGrid";
import { TiltCard } from "@/components/motion/TiltCard";
import { siteConfig } from "@/config/site";
import { getFeaturedBooks } from "@/lib/books";

export function Hero() {
  const featuredBooks = getFeaturedBooks(3);
  const [leftBook, centerBook, rightBook] = featuredBooks;

  return (
    <section className="bg-cream overflow-hidden" aria-labelledby="hero-heading">
      <div className="container-custom py-8 sm:py-14 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          <div className="lg:col-span-6 min-w-0 text-center lg:text-left">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-gold-text mb-3">
              Author Collection &middot; Jeremiah A.A
            </p>
            <h1
              id="hero-heading"
              className="font-heading text-3xl sm:text-5xl lg:text-[3.35rem] font-bold text-ink mb-4 leading-[1.1] tracking-tight text-balance"
            >
              Stories &amp; wisdom worth carrying home.
            </h1>
            <p className="text-muted text-sm sm:text-base mb-6 max-w-md mx-auto lg:mx-0 leading-relaxed">
              Curated business, leadership, and faith books by Jeremiah A.A.
              PDF {siteConfig.currency}{siteConfig.pricing.digital}, printed copies {siteConfig.currency}{siteConfig.pricing.physical} — confirm payment &amp; delivery on WhatsApp.
            </p>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <MagneticButton>
                <Link href="/books" className="btn-primary text-sm px-6 py-3">
                  Shop all books
                </Link>
              </MagneticButton>
              <a href="#catalog" className="btn-outline text-sm px-6 py-3">
                Browse categories
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <SpotlightGrid className="grid grid-cols-3 items-end gap-2.5 sm:gap-5 max-w-sm sm:max-w-lg mx-auto">
              {leftBook && (
                <TiltCard maxTilt={6} scale={1.02} className="mb-2">
                  <Link
                    href={`/books/${leftBook.slug}`}
                    data-spotlight-card
                    className="spotlight-card group relative block w-full h-36 sm:h-52 rounded-lg overflow-hidden bg-white border border-border/70 shadow-lg hover:shadow-xl transition-shadow duration-200"
                  >
                    <Image
                      src={leftBook.coverImage}
                      alt={`Cover of ${leftBook.title}`}
                      fill
                      className="object-contain p-1.5 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 30vw, 144px"
                      priority
                    />
                  </Link>
                </TiltCard>
              )}

              {centerBook && (
                <TiltCard maxTilt={6} scale={1.025} className="z-10">
                  <Link
                    href={`/books/${centerBook.slug}`}
                    data-spotlight-card
                    className="spotlight-card group relative block w-full h-44 sm:h-64 rounded-lg overflow-hidden bg-white border border-border/70 shadow-2xl transition-shadow duration-200"
                  >
                    <Image
                      src={centerBook.coverImage}
                      alt={`Cover of ${centerBook.title}`}
                      fill
                      className="object-contain p-1.5 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 34vw, 176px"
                      priority
                    />
                  </Link>
                </TiltCard>
              )}

              {rightBook && (
                <TiltCard maxTilt={6} scale={1.02} className="mb-2">
                  <Link
                    href={`/books/${rightBook.slug}`}
                    data-spotlight-card
                    className="spotlight-card group relative block w-full h-36 sm:h-52 rounded-lg overflow-hidden bg-white border border-border/70 shadow-lg hover:shadow-xl transition-shadow duration-200"
                  >
                    <Image
                      src={rightBook.coverImage}
                      alt={`Cover of ${rightBook.title}`}
                      fill
                      className="object-contain p-1.5 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 30vw, 144px"
                      priority
                    />
                  </Link>
                </TiltCard>
              )}
            </SpotlightGrid>
          </div>
        </div>
      </div>
    </section>
  );
}
