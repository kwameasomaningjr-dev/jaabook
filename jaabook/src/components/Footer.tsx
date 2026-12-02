"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-brown-dark text-cream mt-auto border-t border-baby-blue/25">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div>
            <span className="font-heading font-bold text-xl text-cream tracking-tight mb-3 inline-block">
              JAABOOK
            </span>
            <p className="text-cream/80 text-sm leading-relaxed">
              Inspiring books by Jeremiah A.A. Physical and digital copies available. Order via WhatsApp.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-baby-blue text-base mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/" className="text-cream/80 hover:text-baby-blue transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/books" className="text-cream/80 hover:text-baby-blue transition-colors text-sm">
                  Books
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-cream/80 hover:text-baby-blue transition-colors text-sm">
                  Cart
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-cream/80 hover:text-baby-blue transition-colors text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cream/80 hover:text-baby-blue transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-baby-blue text-base mb-4">Contact</h3>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2 text-sm text-cream/80">
                <svg className="w-4 h-4 mt-0.5 shrink-0 text-baby-blue" width={16} height={16} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href={`mailto:${siteConfig.email}`} className="text-cream/80 hover:text-baby-blue transition-colors break-all">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-cream/80">
                <svg className="w-4 h-4 mt-0.5 shrink-0 text-baby-blue" width={16} height={16} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href={`tel:${siteConfig.phoneNumber.replace(/\s/g, "")}`} className="text-cream/80 hover:text-baby-blue transition-colors">
                  {siteConfig.phoneNumber}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-cream/80">
                <svg className="w-4 h-4 mt-0.5 shrink-0 text-baby-blue" width={16} height={16} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20${siteConfig.name}%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20books.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/80 hover:text-baby-blue transition-colors"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-baby-blue text-base mb-4">Delivery &amp; Info</h3>
            <ul className="space-y-2 text-sm text-cream/80 leading-relaxed">
              <li>Delivery Areas: {siteConfig.deliveryAreas}</li>
              <li>No online payments — order via WhatsApp.</li>
              <li>Physical books delivered to your location.</li>
              <li>Digital books sent as PDF/eBook.</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/15 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-cream/70">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Inspiring Books by Jeremiah A.A.</p>
        </div>
      </div>
    </footer>
  );
}
