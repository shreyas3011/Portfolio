"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const { projects } = portfolioData;
  const [track, setTrack] = useState<"Data Analytics" | "AI/ML">("Data Analytics");
  const tracks: Array<"Data Analytics" | "AI/ML"> = ["Data Analytics", "AI/ML"];
  const filtered = projects.filter(
    (project) => project.track === track && !project.placeholder,
  );

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-12 sm:px-8 sm:py-16"
    >
      <h1 className="sr-only">Projects</h1>
      <div className="flex flex-wrap gap-3" role="group" aria-label="Project sections">
        {tracks.map((item) => (
          <button
            key={item}
            id={`project-track-${item === "Data Analytics" ? "analytics" : "aiml"}`}
            type="button"
            aria-pressed={track === item}
            onClick={() => setTrack(item)}
            className={`rounded-md border px-4 py-2.5 text-sm font-medium transition-colors ${
              track === item
                ? "border-accent bg-accent text-white"
                : "border-rule bg-surface text-ink-secondary hover:border-accent/50 hover:text-accent"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2" aria-live="polite">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-sm text-ink-muted">Projects will be added soon.</p>
      )}
    </section>
  );
}
