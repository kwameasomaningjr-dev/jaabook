"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartContext";
import { DropdownMenu, type DropdownMenuItem } from "@/components/ui/DropdownMenu";
import { siteConfig } from "@/config/site";

const BOOK_MENU_ITEMS: DropdownMenuItem[] = [
  {
    label: "All Books",
    href: "/books",
    description: "Browse the complete catalogue",
    badge: "All",
  },
  {
    label: "Business",
    href: "/books?category=business",
    description: "Strategy, entrepreneurship & leadership",
  },
  {
    label: "Gospel",
    href: "/books?category=gospel",
    description: "Faith, purpose & spiritual growth",
  },
  {
    label: "Children's",
    href: "/books?category=children",
    description: "Stories & foundational wisdom",
  },
];

const PRIMARY_LINKS = [
  { href: "/request", label: "Order by Title" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const MOBILE_NAV_LINKS = [
  { href: "/books", label: "All Books" },
  { href: "/books?category=business", label: "Business" },
  { href: "/books?category=gospel", label: "Gospel" },
  { href: "/books?category=children", label: "Children's" },
  ...PRIMARY_LINKS,
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { itemCount } = useCart();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    setIsMenuOpen(false);
    if (trimmed) {
      router.push(`/books?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/books");
    }
  };

  return (
    <>
      <div className="no-print bg-forest text-cream text-[11px] sm:text-xs py-2 px-4 text-center font-medium tracking-wide">
        Exclusive delivery on orders above 10 printed copies &middot; PDF {siteConfig.currency}{siteConfig.pricing.digital} &middot; Printed {siteConfig.currency}{siteConfig.pricing.physical}
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
          isScrolled
            ? "bg-cream/80 backdrop-blur-xl border-border/80 shadow-[0_10px_30px_-18px_rgba(26,25,23,0.22)]"
            : "bg-cream/95 backdrop-blur-md border-border"
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 btn-primary text-sm"
        >
          Skip to main content
        </a>

        <div className="container-custom">
          <div
            className={`flex items-center justify-between gap-4 transition-[height] duration-300 ${
              isScrolled ? "h-14 sm:h-[58px]" : "h-16 sm:h-[70px]"
            }`}
          >
            <Link
              href="/"
              className={`font-heading font-bold tracking-tight text-ink hover:text-forest transition-all duration-300 shrink-0 ${
                isScrolled ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
              }`}
              aria-label="JAABOOK home"
            >
              JAABOOK
            </Link>

            <nav
              className="hidden lg:flex items-center gap-7 text-sm font-medium text-ink"
              aria-label="Main navigation"
            >
              <DropdownMenu
                label="Books"
                items={BOOK_MENU_ITEMS}
                isActive={pathname.startsWith("/books")}
              />

              {PRIMARY_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`link-underline transition-colors py-1 ${
                      isActive
                        ? "text-forest font-semibold"
                        : "text-ink/80 hover:text-forest"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <form onSubmit={handleSearch} className="hidden md:flex items-center relative">
                <label htmlFor="header-search" className="sr-only">
                  Search books
                </label>
                <input
                  id="header-search"
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search title, author..."
                  className={`rounded-full border border-border bg-white/90 pl-4 pr-9 text-xs text-ink placeholder:text-muted/70 focus:outline-none focus:border-forest focus:bg-white transition-all duration-300 ${
                    isScrolled ? "w-40 xl:w-48 h-9" : "w-44 xl:w-52 h-10"
                  }`}
                />
                <button
                  type="submit"
                  aria-label="Search books"
                  className="absolute right-2.5 text-muted hover:text-ink p-1 cursor-pointer transition-colors"
                >
                  <svg className="w-4 h-4" width={16} height={16} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </form>

              <Link
                href="/cart"
                className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-ink text-cream hover:bg-forest hover:-translate-y-0.5 active:scale-95 font-medium transition-all duration-200 tabular-nums shrink-0 ${
                  isScrolled
                    ? "min-h-[36px] px-3.5 py-1.5 text-xs"
                    : "min-h-[40px] px-4 py-2 text-xs sm:text-sm"
                }`}
                aria-label={`View cart (${itemCount} items)`}
              >
                Cart ({itemCount})
              </Link>

              <button
                type="button"
                className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-full text-ink hover:bg-cream-dark active:scale-95 transition-all cursor-pointer"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-expanded={isMenuOpen}
                aria-label="Toggle menu"
              >
                <svg className="w-5 h-5" width={20} height={20} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
            <div className="lg:hidden pb-4 pt-2 border-t border-border space-y-3">
              <form onSubmit={handleSearch} className="relative">
                <label htmlFor="mobile-search" className="sr-only">
                  Search books
                </label>
                <input
                  id="mobile-search"
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search title, author..."
                  className="w-full h-11 rounded-full border border-border bg-white pl-4 pr-10 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:border-forest"
                />
                <button
                  type="submit"
                  aria-label="Search books"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink p-1 cursor-pointer"
                >
                  <svg className="w-4 h-4" width={16} height={16} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </form>

              <nav className="grid grid-cols-2 gap-1.5" aria-label="Mobile navigation">
                {MOBILE_NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-2.5 rounded-lg text-sm font-medium text-ink hover:bg-cream-dark active:scale-[0.98] transition-all"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
