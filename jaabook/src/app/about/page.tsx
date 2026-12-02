import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AuthorStory } from "@/components/AuthorStory";
import { CTA } from "@/components/CTA";
import Link from "next/link";
import { getAvailableBooks } from "@/lib/books";
import { siteConfig } from "@/config/site";

export default function About() {
  const bookCount = getAvailableBooks().length;

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1" role="main">
        <section className="section bg-cream border-b border-cream-dark" aria-labelledby="about-hero-heading">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-baby-blue-light border border-baby-blue-dark/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brown mb-4">
                Meet the Author
              </span>
              <h1 id="about-hero-heading" className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brown mb-4">
                Jeremiah A.A.
              </h1>
              <p className="text-brown-light text-base sm:text-lg leading-relaxed mb-6">
                Author of {bookCount} published works spanning business strategy, character leadership,
                faith, and education.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/books" className="btn-primary px-6 py-2.5">
                  Explore Published Books
                </Link>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20${siteConfig.name}%2C%20I%20would%20like%20to%20learn%20more%20about%20the%20author.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp px-6 py-2.5"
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
