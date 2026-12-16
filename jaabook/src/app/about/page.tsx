import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AuthorStory } from "@/components/AuthorStory";
import { CTA } from "@/components/CTA";
import { MagneticButton } from "@/components/motion/MagneticButton";
import Link from "next/link";
import { getAvailableBooks } from "@/lib/books";
import { siteConfig } from "@/config/site";

export default function About() {
  const bookCount = getAvailableBooks().length;

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1" role="main">
        <section className="section bg-cream border-b border-border" aria-labelledby="about-hero-heading">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-6 rounded-full overflow-hidden border-2 border-border shadow-lg bg-white">
                <Image
                  src="/images/author.jpg"
                  alt="Jeremiah A.A., Author"
                  fill
                  className="object-cover object-top"
                  sizes="160px"
                  priority
                />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-text mb-3">
                Meet the Author
              </p>
              <h1 id="about-hero-heading" className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-4">
                Jeremiah A.A.
              </h1>
              <p className="text-muted text-base sm:text-lg leading-relaxed mb-6">
                Author of {bookCount} published works spanning business strategy, character leadership,
                faith, and education.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <MagneticButton>
                  <Link href="/books" className="btn-primary text-sm px-6 py-3">
                    Explore published books
                  </Link>
                </MagneticButton>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20${siteConfig.name}%2C%20I%20would%20like%20to%20learn%20more%20about%20the%20author.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-sm px-6 py-3"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
        <AuthorStory />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
