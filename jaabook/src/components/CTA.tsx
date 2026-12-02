"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { openWhatsApp } from "@/lib/whatsapp";

export function CTA() {
  const [note, setNote] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = note.trim()
      ? `Hello ${siteConfig.name}, ${note.trim()}`
      : `Hello ${siteConfig.name}, I would like to place a book order or inquire about bulk printed copies.`;
    openWhatsApp(msg);
    setNote("");
  };

  return (
    <section className="py-8 sm:py-12" aria-labelledby="cta-heading">
      <div className="container-custom">
        <div className="rounded-2xl bg-forest text-cream px-6 py-8 sm:px-10 sm:py-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-lg">
            <h2 id="cta-heading" className="font-heading text-2xl sm:text-3xl font-bold text-cream mb-2">
              Order direct on WhatsApp
            </h2>
            <p className="text-cream/80 text-sm leading-relaxed">
              PDFs ({siteConfig.currency}{siteConfig.pricing.digital}) are sent via WhatsApp after payment confirmation. Printed copies ({siteConfig.currency}{siteConfig.pricing.physical}) above 10 copies include exclusive delivery.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full min-w-0 lg:w-auto lg:min-w-[420px]">
            <label htmlFor="cta-note" className="sr-only">
              Book title or inquiry
            </label>
            <input
              id="cta-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Book title or bulk order inquiry..."
              className="flex-1 min-w-0 h-12 rounded-full bg-white px-5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <button
              type="submit"
              className="btn-accent h-12 px-6 text-sm font-semibold shrink-0"
            >
              Chat on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
