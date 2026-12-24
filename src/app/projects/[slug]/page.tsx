import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface ProjectPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = portfolioData.projects.find((p) => p.slug === params.slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const project = portfolioData.projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }
  const projectIndex = portfolioData.projects.findIndex((item) => item.slug === project.slug);
  const previousProject = portfolioData.projects[projectIndex - 1];
  const nextProject = portfolioData.projects[projectIndex + 1];

  return (
    <article className="mx-auto max-w-3xl px-6 py-14 sm:px-8 sm:py-20">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Projects</span>
      </Link>

      <header className="mt-8 border-b border-rule pb-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
          {project.category}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          {project.shortDescription}
        </p>
        {project.placeholder && (
          <p className="mt-4 inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
            Projects in progress — TODO: replace with real details
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-4">
          {project.repositoryUrl ? (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View Repository</span>
            </a>
          ) : (
            <span className="rounded border border-rule bg-surface px-3 py-1.5 font-mono text-xs text-ink-muted">
              GitHub repository URL pending
            </span>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-rule bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
        <nav className="mt-12 grid gap-3 border-t border-rule pt-6 sm:grid-cols-2" aria-label="Project navigation">
          {previousProject ? (
            <Link href={`/projects/${previousProject.slug}`} className="rounded-xl border border-rule bg-surface p-4 text-sm text-ink-secondary hover:border-accent/40 hover:text-accent">
              <span className="block text-xs text-ink-muted">Previous project</span>
              <span className="mt-1 block font-medium">{previousProject.title}</span>
            </Link>
          ) : <span />}
          {nextProject ? (
            <Link href={`/projects/${nextProject.slug}`} className="rounded-xl border border-rule bg-surface p-4 text-right text-sm text-ink-secondary hover:border-accent/40 hover:text-accent">
              <span className="block text-xs text-ink-muted">Next project</span>
              <span className="mt-1 block font-medium">{nextProject.title}</span>
            </Link>
          ) : <span />}
        </nav>
      </header>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="text-lg font-semibold text-ink">Problem & Objective</h2>
          <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
            {project.problemObjective}
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink">My Contribution</h2>
          <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
            {project.contributionSummary}
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink">
            Data Processing, Modeling & Architecture
          </h2>
          <ul className="mt-3 space-y-3 text-base leading-relaxed text-ink-secondary">
            {project.approachDetails.map((detail) => (
              <li key={detail} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink">Evaluation & Outcomes</h2>
          <ul className="mt-3 space-y-3 text-base leading-relaxed text-ink-secondary">
            {project.evaluationAndOutcome.map((outcome) => (
              <li key={outcome} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted"
                />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink">Tools & Technologies</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-rule bg-surface px-3 py-1 font-mono text-xs text-ink-secondary"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>
        {project.dashboardEmbedUrl && (
          <section>
            <h2 className="text-lg font-semibold text-ink">Interactive Dashboard</h2>
            <iframe
              title={`${project.title} dashboard`}
              src={project.dashboardEmbedUrl}
              className="mt-3 aspect-video w-full rounded-xl border border-rule bg-surface"
              allowFullScreen
            />
          </section>
        )}
      </div>
    </article>
  );
}
