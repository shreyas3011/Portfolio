"use client";

import { useMemo, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { MotionSection } from "./MotionSection";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const { projects } = portfolioData;
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", "Power BI", "SQL", "Python", "Excel", "ML"];
  const filtered = useMemo(() => projects.filter((project) => {
    const matchesCategory =
      category === "All" ||
      project.category.includes(category) ||
      project.tags?.some((tag) => tag.toLowerCase().includes(category.toLowerCase()));
    const haystack = `${project.title} ${project.category} ${project.stack.join(" ")} ${project.shortDescription}`.toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase());
  }), [projects, category, query]);

  return (
    <MotionSection
      id="projects"
      className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20"
    >
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">03 / Projects</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">Selected work & experiments</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          Analytics, BI, SQL, and machine learning projects. In-progress ideas are clearly marked.
        </p>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                category === item
                  ? "border-accent bg-accent text-white"
                  : "border-rule bg-surface text-ink-secondary hover:border-accent/50 hover:text-accent"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search projects..."
          className="h-10 w-full rounded-full border border-rule bg-surface px-4 text-sm text-ink outline-none placeholder:text-ink-muted focus:border-accent sm:w-64"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-xl border border-rule bg-surface p-8 text-center text-sm text-ink-muted">No projects match this search.</p>
      )}
    </MotionSection>
  );
}
