import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { portfolioData } from "@/data/portfolio";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";

const pageDescriptions: Record<string, string> = {
  about: "My background, education, and what drives my work.",
  skills: "The tools and methods I use to turn data into insight.",
  projects: "Selected analytics, business intelligence, and ML work.",
  experience: "A closer look at my industry experience and contributions.",
  certifications: "Training and credentials across analytics and machine learning.",
  contact: "Get in touch about a role, collaboration, or project.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-8" id="services">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Dashboards", "Interactive Power BI and Tableau views for clear decisions."],
            ["SQL reporting", "Reusable queries, CTEs, windows functions, and clean models."],
            ["Data cleaning", "Reliable validation, transformation, and EDA workflows."],
            ["KPI tracking", "Business metrics, trend analysis, and stakeholder-ready insights."],
          ].map(([title, copy]) => (
            <article key={title} className="glass-card rounded-2xl p-5">
              <h2 className="text-sm font-semibold text-ink">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-8 sm:pb-20">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
              Explore
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
              Get to know my work
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
            Browse each part of my portfolio, from the projects I have built to
            the experience and skills behind them.
          </p>
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.navigation
            .filter((item) => item.id in pageDescriptions)
            .map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="group flex h-full min-h-32 flex-col justify-between rounded-lg border border-rule bg-surface p-5 transition-colors hover:border-accent/40"
                >
                  <span className="text-sm leading-relaxed text-ink-secondary">
                    {pageDescriptions[item.id]}
                  </span>
                  <span className="mt-5 flex items-center justify-between text-sm font-semibold text-ink">
                    {item.label}
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-muted transition-colors group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </>
  );
}
