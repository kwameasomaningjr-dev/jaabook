import Link from "next/link";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { siteConfig } from "@/config/site";

export function CTA() {
  return (
    <section className="py-8 sm:py-12" aria-labelledby="cta-heading">
      <ScrollReveal className="container-custom">
        <div className="rounded-2xl bg-forest text-cream px-6 py-8 sm:px-10 sm:py-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
          <div className="max-w-xl">
            <h2 id="cta-heading" className="font-heading text-2xl sm:text-3xl font-bold text-cream mb-2">
              Looking for a specific title?
            </h2>
            <p className="text-cream/85 text-sm leading-relaxed space-y-1.5">
              <span className="block font-medium text-cream">
                Best selling Author,
                <br />
                Request or order here @
              </span>
              <span className="block">
                Kindly generate your auto-invoice, and confirm MoMo ({siteConfig.payment.momoNumber}) or
                <br />
                Bank name: {siteConfig.payment.bankName} Account Number: {siteConfig.payment.bankAccountNumber}
                <br />
                Account Holder Name: {siteConfig.payment.bankAccountName}
              </span>
              <span className="block">
                Order your payment and wait for the Author confirmation via WhatsApp.
              </span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <MagneticButton className="w-full sm:w-auto">
              <Link
                href="/request"
                className="btn-accent w-full sm:w-auto h-12 px-6 text-sm font-semibold"
              >
                Order by title of choice
              </Link>
            </MagneticButton>
            <MagneticButton className="w-full sm:w-auto">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20${siteConfig.name}%2C%20I%20would%20like%20to%20place%20an%20order.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full sm:w-auto border border-cream/35 text-cream hover:bg-cream/10 h-12 px-6 text-sm font-semibold"
              >
                Chat on WhatsApp
              </a>
            </MagneticButton>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
