import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function AuthorStory() {
  return (
    <section className="section bg-white border-b border-border" aria-labelledby="author-story-heading">
      <ScrollReveal className="container-custom">
        <div className="max-w-3xl mx-auto">
          <h2 id="author-story-heading" className="font-heading text-2xl sm:text-3xl font-bold text-ink mb-6 text-center">
            The Author&apos;s Story
          </h2>
          <div className="space-y-5 text-muted text-base leading-relaxed">
            <p>
              Jeremiah A.A. is a prolific writer with a sound mind and an intelligent approach to making complex ideas easy to read and understand.
            </p>
            <p>
              All of his books are the product of practical research, written to provide solutions to the sensitive and disconcerting issues people face in every area of life.
            </p>
            <p>
              His problem-solving skills have helped him establish several growing businesses and organisations globally.
            </p>
            <p>
              A God-fearing young man, he is committed to emphasising integrity in all his engagements.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
