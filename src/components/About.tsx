import { portfolioData } from "@/data/portfolio";

export function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="mx-auto max-w-4xl px-6 py-16 sm:px-8 sm:py-20"
    >
      <h1 className="text-3xl font-semibold tracking-tight text-ink">About</h1>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-secondary">
        {about.summary}
      </p>
    </section>
  );
}
