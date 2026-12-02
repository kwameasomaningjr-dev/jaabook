"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useCart } from "@/components/CartContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/books", label: "Books" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { itemCount } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 bg-cream/95 backdrop-blur-md border-b border-cream-dark ${
        isScrolled ? "shadow-sm" : ""
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 btn-primary text-sm"
      >
        Skip to main content
      </a>

      <div className="container-custom">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-brown hover:text-brown-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-baby-blue-dark rounded-lg px-1 py-1"
            aria-label="JAABOOK home"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brown text-cream border border-baby-blue/40 shrink-0">
              <svg
                className="w-5 h-5"
                width={20}
                height={20}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </span>
            <span className="font-heading font-bold text-xl text-brown tracking-tight">
              JAABOOK
            </span>
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-6">
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium" aria-label="Main navigation">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`transition-colors py-1.5 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-baby-blue-dark rounded-xs ${
                      isActive
                        ? "text-brown font-semibold border-baby-blue-dark"
                        : "text-brown-light border-transparent hover:text-brown hover:border-cream-dark"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/cart"
              className="relative inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg border border-cream-dark bg-white text-brown hover:border-baby-blue-dark hover:bg-cream-light transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-baby-blue-dark"
              aria-label={`View cart (${itemCount} items)`}
            >
              <svg
                className="w-5 h-5 shrink-0"
                width={20}
                height={20}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-baby-blue text-brown-dark text-xs font-bold tabular-nums">
                {itemCount}
              </span>
            </Link>

            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-lg text-brown hover:bg-cream-dark/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-baby-blue-dark cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                width={24}
                height={24}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav
            className="md:hidden bg-white rounded-xl border border-cream-dark mb-4 py-2 shadow-md"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-baby-blue-light/50 text-brown font-semibold"
                      : "text-brown hover:bg-cream"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/cart"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-between px-4 py-3 text-sm font-semibold text-brown border-t border-cream-dark hover:bg-cream transition-colors"
            >
              <span>Shopping Cart</span>
              <span className="px-2 py-0.5 rounded-full bg-baby-blue text-brown-dark text-xs font-bold tabular-nums">
                {itemCount}
              </span>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
