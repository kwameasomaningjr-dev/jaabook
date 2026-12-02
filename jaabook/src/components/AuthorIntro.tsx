import Link from "next/link";
import { siteConfig } from "@/config/site";

export function AuthorIntro() {
  return (
    <section className="section bg-cream" aria-labelledby="author-heading">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <h2 id="author-heading" className="font-heading text-2xl sm:text-3xl font-bold text-brown mb-5">
            About the Author
          </h2>
          <p className="text-brown-light text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Jeremiah A.A is a prolific writer with a sound mind and an intelligent approach to
            making complex ideas easy to read and understand. All of his books are the product of
            practical research, written to provide solutions to the sensitive and disconcerting
            issues people face in every area of life.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/books" className="btn-outline px-6 py-2.5">
              Browse Books
            </Link>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20${siteConfig.name}%2C%20I%20would%20like%20to%20learn%20more%20about%20the%20author.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp px-6 py-2.5"
            >
              Contact Author
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
