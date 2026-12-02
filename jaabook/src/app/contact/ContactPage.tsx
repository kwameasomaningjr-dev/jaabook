"use client";

import { siteConfig } from "@/config/site";

export function ContactPage() {
  return (
    <section className="section bg-white" aria-labelledby="contact-heading">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-baby-blue-light border border-baby-blue-dark/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brown mb-3">
              Customer Support
            </span>
            <h1 id="contact-heading" className="font-heading text-3xl sm:text-4xl font-bold text-brown mb-4">
              Get In Touch
            </h1>
            <p className="text-brown-light max-w-2xl mx-auto leading-relaxed">
              Have questions about our books or need assistance with your order?
              We&apos;re here to help! Reach out directly via WhatsApp, phone, or email.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            <div className="card p-6 text-center flex flex-col items-center">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-baby-blue-light border border-baby-blue-dark/40 text-brown mb-4">
                <svg className="w-6 h-6" width={24} height={24} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.67m-5.421 7.403h-.004a19.79 19.79 0 01-9.6-2.473 19.63 19.63 0 01-5.493-9.198 19.77 19.77 0 012.438-9.742 19.67 19.67 0 019.696-2.502c3.573.334 6.893 1.584 9.633 3.842 2.727 2.245 4.302 5.27 4.582 8.705.083 1.005-.157 1.99-.532 2.779a20.16 20.16 0 01-4.96 3.826c-1.746.808-3.64 1.35-5.628 1.486l-.078.002z" />
                </svg>
              </span>
              <h2 className="font-heading text-lg font-bold text-brown mb-1">WhatsApp</h2>
              <p className="text-xs text-brown-light mb-4">Fastest response for book orders</p>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20${siteConfig.name}%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20books.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full text-sm mt-auto"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="card p-6 text-center flex flex-col items-center">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-baby-blue-light border border-baby-blue-dark/40 text-brown mb-4">
                <svg className="w-6 h-6" width={24} height={24} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </span>
              <h2 className="font-heading text-lg font-bold text-brown mb-1">Phone</h2>
              <p className="text-xs text-brown-light mb-4">Call us directly for inquiries</p>
              <a
                href={`tel:${siteConfig.phoneNumber.replace(/\s/g, "")}`}
                className="btn-secondary w-full text-sm mt-auto"
              >
                {siteConfig.phoneNumber}
              </a>
            </div>

            <div className="card p-6 text-center flex flex-col items-center">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-baby-blue-light border border-baby-blue-dark/40 text-brown mb-4">
                <svg className="w-6 h-6" width={24} height={24} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <h2 className="font-heading text-lg font-bold text-brown mb-1">Email</h2>
              <p className="text-xs text-brown-light mb-4">Send us an email anytime</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="btn-secondary w-full text-sm mt-auto break-all"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-cream border border-baby-blue-dark/40 text-center">
            <h2 className="font-heading text-xl font-bold text-brown mb-2">Delivery Information</h2>
            <p className="text-brown-light text-sm max-w-xl mx-auto">
              Physical book deliveries cover <strong className="text-brown">{siteConfig.deliveryAreas}</strong>.
              Digital copies (PDF/eBook) are sent directly via WhatsApp or email once confirmed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
