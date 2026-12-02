"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-cream text-ink mt-auto border-t border-border">
      <ScrollReveal className="container-custom py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <span className="font-heading font-bold text-lg text-ink tracking-tight mb-3 inline-block">
              JAABOOK
            </span>
            <p className="text-muted text-xs leading-relaxed">
              {siteConfig.deliveryAreas}
            </p>
            <p className="text-muted text-xs mt-1 leading-relaxed">
              {siteConfig.phoneNumber} &middot; {siteConfig.email}
            </p>
          </div>

          <div>
            <h3 className="font-sans font-semibold text-xs uppercase tracking-wider text-ink mb-3">
              Shop
            </h3>
            <ul className="space-y-2 text-xs text-muted">
              <li>
                <Link href="/books" className="link-underline inline-block hover:text-ink transition-colors">
                  All Books
                </Link>
              </li>
              <li>
                <Link href="/books?category=business" className="link-underline inline-block hover:text-ink transition-colors">
                  Business Books
                </Link>
              </li>
              <li>
                <Link href="/books?category=gospel" className="link-underline inline-block hover:text-ink transition-colors">
                  Gospel Books
                </Link>
              </li>
              <li>
                <Link href="/books?category=children" className="link-underline inline-block hover:text-ink transition-colors">
                  Children&apos;s Books
                </Link>
              </li>
              <li>
                <Link href="/request" className="link-underline inline-block hover:text-ink transition-colors">
                  Order by Title
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans font-semibold text-xs uppercase tracking-wider text-ink mb-3">
              Payment &amp; Delivery
            </h3>
            <ul className="space-y-2 text-xs text-muted">
              <li>PDF: {siteConfig.currency}{siteConfig.pricing.digital} (sent on WhatsApp after approval)</li>
              <li>Printed: {siteConfig.currency}{siteConfig.pricing.physical} (Exclusive delivery &gt; 10 copies)</li>
              <li>MoMo: {siteConfig.payment.momoNumber} ({siteConfig.payment.momoName})</li>
              <li>{siteConfig.payment.bankName}: {siteConfig.payment.bankAccountNumber}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans font-semibold text-xs uppercase tracking-wider text-ink mb-3">
              Connect
            </h3>
            <ul className="space-y-2 text-xs text-muted">
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20${siteConfig.name}%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20books.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-block hover:text-ink transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.phoneNumber.replace(/\s/g, "")}`} className="link-underline inline-block hover:text-ink transition-colors">
                  Call {siteConfig.phoneNumber}
                </a>
              </li>
              <li>
                <Link href="/about" className="link-underline inline-block hover:text-ink transition-colors">
                  About the Author
                </Link>
              </li>
              <li>
                <Link href="/contact" className="link-underline inline-block hover:text-ink transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-muted">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Inspiring Books by Jeremiah A.A.</p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
