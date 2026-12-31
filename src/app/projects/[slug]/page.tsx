import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface ProjectPageProps {
  params: { slug: string };
  searchParams?: { track?: string };
}

function hasValue(value?: string): value is string {
  return Boolean(value?.trim() && !/^\[ADD\]$/i.test(value.trim()));
}

function hasItems(items?: string[]): items is string[] {
  return Boolean(items?.some(hasValue));
}

function getProject(slug: string) {
  return portfolioData.projects.find(
    (project) => project.slug === slug && !project.placeholder,
  );
}

export function generateStaticParams() {
  return portfolioData.projects
    .filter((project) => !project.placeholder)
    .map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProject(params.slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.shortDescription ?? project.work ?? project.title,
  };
}

export default function ProjectDetailPage({ params, searchParams }: ProjectPageProps) {
  const project = getProject(params.slug);
  if (!project) {
    notFound();
  }

  const requestedTrack = searchParams?.track;
  const returnTrack =
    requestedTrack === "AI/ML" || requestedTrack === "Data Analytics"
      ? requestedTrack
      : project.track;
  const backHref = `/projects?track=${encodeURIComponent(returnTrack)}`;
  const summary = [
    { label: "Problem", value: project.problem },
    { label: "My work", value: project.work ?? project.shortDescription },
    { label: "Result", value: project.result },
  ].filter((item) => hasValue(item.value));
  const process = project.process ?? project.approachDetails ?? [];
  const dataDetails = [
    { label: "Source", value: project.data?.source },
    { label: "Size", value: project.data?.size },
    { label: "Data type", value: project.data?.type },
  ].filter((item) => hasValue(item.value));
  const tools = (project.tools ?? project.stack ?? []).filter(hasValue);
  const thumbnail = hasValue(project.thumbnail) ? project.thumbnail : undefined;

  return (
    <article className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-16">
      <Link
        href={backHref}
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
      </header>

      <div className="mt-10 space-y-10">
        {summary.length > 0 && (
          <section aria-labelledby="project-summary">
            <h2 id="project-summary" className="text-xl font-semibold text-ink">
              Summary
            </h2>
            <dl className="mt-4 space-y-4">
              {summary.map((item) => (
                <div key={item.label}>
                  <dt className="text-sm font-semibold text-ink">{item.label}</dt>
                  <dd className="mt-1 text-base leading-relaxed text-ink-secondary">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {hasItems(project.questions) && (
          <section aria-labelledby="business-questions">
            <h2 id="business-questions" className="text-xl font-semibold text-ink">
              Business Questions
            </h2>
            <ul className="mt-3 space-y-2 text-base leading-relaxed text-ink-secondary">
              {project.questions.filter(hasValue).map((question) => (
                <li key={question} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{question}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {dataDetails.length > 0 && (
          <section aria-labelledby="project-data">
            <h2 id="project-data" className="text-xl font-semibold text-ink">
              Data
            </h2>
            <dl className="mt-3 grid gap-4 sm:grid-cols-3">
              {dataDetails.map((item) => (
                <div key={item.label} className="rounded-lg border border-rule bg-surface p-4">
                  <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm text-ink-secondary">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {hasItems(process) && (
          <section aria-labelledby="project-process">
            <h2 id="project-process" className="text-xl font-semibold text-ink">
              Process
            </h2>
            <ul className="mt-3 space-y-3 text-base leading-relaxed text-ink-secondary">
              {process.filter(hasValue).map((step) => (
                <li key={step} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(hasItems(project.findings) || thumbnail) && (
          <section aria-labelledby="project-results">
            <h2 id="project-results" className="text-xl font-semibold text-ink">
              Results
            </h2>
            {thumbnail && (
              <Image
                src={thumbnail}
                alt={project.thumbnailAlt || `${project.title} results`}
                width={1200}
                height={675}
                sizes="(min-width: 896px) 832px, 100vw"
                className="mt-4 w-full rounded-xl border border-rule object-cover"
              />
            )}
            {hasItems(project.findings) && (
              <ul className="mt-3 space-y-3 text-base leading-relaxed text-ink-secondary">
                {project.findings.filter(hasValue).map((finding) => (
                  <li key={finding} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {hasItems(project.recommendations) && (
          <section aria-labelledby="project-recommendations">
            <h2 id="project-recommendations" className="text-xl font-semibold text-ink">
              Recommendations
            </h2>
            <ul className="mt-3 space-y-3 text-base leading-relaxed text-ink-secondary">
              {project.recommendations.filter(hasValue).map((recommendation) => (
                <li key={recommendation} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{recommendation}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {tools.length > 0 && (
          <section aria-labelledby="project-tools">
            <h2 id="project-tools" className="text-xl font-semibold text-ink">
              Tools
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded border border-rule bg-surface px-3 py-1 font-mono text-xs text-ink-secondary"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </section>
        )}

        {(hasValue(project.links?.github) ||
          hasValue(project.links?.sql) ||
          hasValue(project.links?.dashboardFile) ||
          hasValue(project.links?.dashboard) ||
          hasValue(project.links?.demo)) && (
          <section aria-labelledby="project-links">
            <h2 id="project-links" className="text-xl font-semibold text-ink">
              Project Links
            </h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {hasValue(project.links?.github) && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  Code
                </a>
              )}
              {hasValue(project.links?.sql) && (
                <a
                  href={project.links.sql}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-rule bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  SQL Queries
                </a>
              )}
              {hasValue(project.links?.dashboardFile) && (
                <a
                  href={project.links.dashboardFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-rule bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Dashboard File
                </a>
              )}
              {hasValue(project.links?.dashboard) && (
                <a
                  href={project.links.dashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-rule bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live Dashboard
                </a>
              )}
              {hasValue(project.links?.demo) && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-rule bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Demo
                </a>
              )}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
