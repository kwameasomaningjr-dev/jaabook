import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { FeaturedBooks } from "@/components/FeaturedBooks";
import { ComingSoonSection } from "@/components/ComingSoonSection";
import { AuthorIntro } from "@/components/AuthorIntro";
import { CTA } from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1" role="main">
        <Hero />
        <FeaturedBooks />
        <ComingSoonSection />
        <AuthorIntro />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
