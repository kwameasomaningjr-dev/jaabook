import { siteConfig } from "@/config/site";

export function CTA() {
  return (
    <section className="section bg-brown text-cream" aria-labelledby="cta-heading">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center px-6 py-10 sm:py-14 rounded-2xl bg-brown-dark/60 border border-baby-blue/30 shadow-lg">
          <span className="inline-flex items-center gap-2 rounded-full bg-baby-blue text-brown-dark px-3.5 py-1 text-xs font-bold uppercase tracking-wider mb-4">
            Fast &amp; Personal Ordering
          </span>
          <h2 id="cta-heading" className="font-heading text-2xl sm:text-3xl font-bold text-cream mb-4">
            Ready to start reading?
          </h2>
          <p className="text-cream/85 text-base sm:text-lg mb-8">
            Browse our collection and order your physical or digital copy via WhatsApp today.
          </p>
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20${siteConfig.name}%2C%20I%20would%20like%20to%20place%20an%20order.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp px-8 py-3.5 text-base"
          >
            <svg className="w-5 h-5 shrink-0" width={20} height={20} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.67m-5.421 7.403h-.004a19.79 19.79 0 01-9.6-2.473 19.63 19.63 0 01-5.493-9.198 19.77 19.77 0 012.438-9.742 19.67 19.67 0 019.696-2.502c3.573.334 6.893 1.584 9.633 3.842 2.727 2.245 4.302 5.27 4.582 8.705.083 1.005-.157 1.99-.532 2.779a20.16 20.16 0 01-4.96 3.826c-1.746.808-3.64 1.35-5.628 1.486l-.078.002z" />
            </svg>
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
