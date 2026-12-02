"use client";

import { MagneticButton } from "@/components/motion/MagneticButton";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SpotlightGrid } from "@/components/motion/SpotlightGrid";
import { siteConfig } from "@/config/site";

export function ContactPage() {
  return (
    <section className="section bg-cream" aria-labelledby="contact-heading">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-text mb-2">
              Customer Support
            </p>
            <h1 id="contact-heading" className="font-heading text-3xl sm:text-4xl font-bold text-ink mb-3">
              Get in touch
            </h1>
            <p className="text-muted max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
              Have questions about our books, bulk printed orders, or PDF copies?
              Reach out directly via WhatsApp, phone, or email.
            </p>
          </div>

          <ScrollReveal>
            <SpotlightGrid className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
              <div
                data-spotlight-card
                className="spotlight-card card p-6 text-center flex flex-col items-center hover:-translate-y-0.5"
              >
                <h2 className="font-heading text-lg font-bold text-ink mb-1">WhatsApp</h2>
                <p className="text-xs text-muted mb-5">Fastest response for orders &amp; inquiries</p>
                <MagneticButton className="w-full mt-auto">
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20${siteConfig.name}%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20books.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full text-xs sm:text-sm"
                  >
                    Chat on WhatsApp
                  </a>
                </MagneticButton>
              </div>

              <div
                data-spotlight-card
                className="spotlight-card card p-6 text-center flex flex-col items-center hover:-translate-y-0.5"
              >
                <h2 className="font-heading text-lg font-bold text-ink mb-1">Phone</h2>
                <p className="text-xs text-muted mb-5">Call us directly</p>
                <a
                  href={`tel:${siteConfig.phoneNumber.replace(/\s/g, "")}`}
                  className="btn-outline w-full text-xs sm:text-sm mt-auto"
                >
                  {siteConfig.phoneNumber}
                </a>
              </div>

              <div
                data-spotlight-card
                className="spotlight-card card p-6 text-center flex flex-col items-center hover:-translate-y-0.5"
              >
                <h2 className="font-heading text-lg font-bold text-ink mb-1">Email</h2>
                <p className="text-xs text-muted mb-5">Send an email anytime</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="btn-outline w-full text-xs sm:text-sm mt-auto break-all"
                >
                  {siteConfig.email}
                </a>
              </div>
            </SpotlightGrid>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="p-6 rounded-2xl bg-white border border-border text-center space-y-2">
              <h2 className="font-heading text-xl font-bold text-ink">
                Official Payment &amp; Delivery Information
              </h2>
              <p className="text-muted text-sm max-w-2xl mx-auto leading-relaxed">
                <strong className="text-ink">PDF copies ({siteConfig.currency}{siteConfig.pricing.digital}):</strong> sent directly via WhatsApp once the Author approves payment.{" "}
                <strong className="text-ink">Printed copies ({siteConfig.currency}{siteConfig.pricing.physical}):</strong> delivered across{" "}
                <strong className="text-ink">{siteConfig.deliveryAreas}</strong> — orders above 10 printed copies include our exclusive delivery package.
              </p>
              <p className="text-xs text-muted pt-2">
                <strong className="text-ink">MoMo:</strong> {siteConfig.payment.momoNumber} ({siteConfig.payment.momoName}) &middot;{" "}
                <strong className="text-ink">{siteConfig.payment.bankName}:</strong> {siteConfig.payment.bankAccountNumber} ({siteConfig.payment.bankAccountName})
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
