import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactPage as ContactPageContent } from "./ContactPage";

export default function Contact() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1" role="main">
        <ContactPageContent />
      </main>
      <Footer />
    </>
  );
}
