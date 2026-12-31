import { portfolioData } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const projects = portfolioData.projects
    .filter(
      (project) => project.track === "Data Analytics" && !project.placeholder,
    )
    .sort(
      (a, b) =>
        (a.order ?? Number.MAX_SAFE_INTEGER) -
        (b.order ?? Number.MAX_SAFE_INTEGER),
    );
  const featured = projects.filter((project) => project.featured).slice(0, 4);
  const featuredSlugs = new Set(featured.map((project) => project.slug));
  const moreProjects = projects.filter(
    (project) => !featuredSlugs.has(project.slug),
  );

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-12 sm:px-8 sm:py-16"
    >
      <header className="mb-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
          Selected work
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Projects
        </h1>
      </header>

      {projects.length > 0 ? (
        <div className="space-y-12">
          {featured.length > 0 && (
            <section aria-labelledby="featured-projects-heading">
              <h2
                id="featured-projects-heading"
                className="mb-5 text-xl font-semibold tracking-tight text-ink"
              >
                Featured Projects
              </h2>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {featured.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </section>
          )}
          {moreProjects.length > 0 && (
            <section aria-labelledby="more-projects-heading">
              <h2
                id="more-projects-heading"
                className="mb-5 text-xl font-semibold tracking-tight text-ink"
              >
                More Projects
              </h2>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {moreProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <p className="mt-8 text-sm text-ink-muted">Projects will be added soon.</p>
      )}
    </section>
  );
}
