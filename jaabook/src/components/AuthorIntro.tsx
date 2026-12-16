import Image from "next/image";
import Link from "next/link";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { siteConfig } from "@/config/site";

export function AuthorIntro() {
  return (
    <section className="py-10 sm:py-12 border-t border-border bg-cream-light" aria-labelledby="author-heading">
      <ScrollReveal className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-5 rounded-full overflow-hidden border-2 border-border shadow-md bg-white">
            <Image
              src="/images/author.jpg"
              alt="Jeremiah A.A., Author"
              fill
              className="object-cover object-top"
              sizes="128px"
            />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-text mb-2">
            About the Author
          </p>
          <h2 id="author-heading" className="font-heading text-2xl sm:text-3xl font-bold text-ink mb-4">
            Jeremiah A.A.
          </h2>
          <p className="text-muted text-sm sm:text-base leading-relaxed mb-6 max-w-2xl mx-auto">
            Jeremiah A.A. is a prolific writer with a sound mind and an intelligent approach to
            making complex ideas easy to read and understand. All of his books are the product of
            practical research, written to provide clear solutions across business, leadership, faith, and education.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/about" className="btn-outline text-sm px-5 py-2.5">
              Read author story
            </Link>
            <MagneticButton>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20${siteConfig.name}%2C%20I%20would%20like%20to%20learn%20more%20about%20the%20author.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm px-5 py-2.5"
              >
                Contact author
              </a>
            </MagneticButton>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
