import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { ProjectImage } from "@/components/ProjectImage";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

interface ProjectPageProps {
  params: { slug: string };
}

function hasValue(value?: string): value is string {
  return Boolean(value?.trim() && !/^\[ADD(?:\s*:[^\]]*)?\]$/i.test(value.trim()));
}

function hasItems(items?: string[]): items is string[] {
  return Boolean(items?.some(hasValue));
}

function getProject(slug: string) {
  return portfolioData.projects.find(
    (project) => project.slug === slug && !project.placeholder,
  );
}

function projectLinks(project: ProjectItem) {
  const links = project.links;
  return [
    { label: "GitHub repository", href: links?.github, kind: "github" },
    { label: "Dashboard Demo", href: links?.demo ?? links?.dashboard, kind: "external" },
    { label: "Preprocessing notebook", href: links?.preprocessingNotebook, kind: "external" },
    { label: "EDA notebook", href: links?.edaNotebook, kind: "external" },
    { label: "SQL folder", href: links?.sqlFolder ?? links?.sql, kind: "external" },
    { label: "DAX measures", href: links?.daxMeasures, kind: "external" },
    { label: "Power BI file", href: links?.dashboardFile, kind: "external" },
  ].filter((link) => hasValue(link.href));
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
    description: project.shortDescription ?? project.title,
  };
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const project = getProject(params.slug);
  if (!project) {
    notFound();
  }

  const backHref = "/projects";
  const links = projectLinks(project);
  const githubUrl = hasValue(project.links?.github) ? project.links.github : undefined;
  const dashboardDemoUrl = hasValue(project.links?.demo ?? project.links?.dashboard)
    ? project.links?.demo ?? project.links?.dashboard
    : undefined;
  const viewResultHref = hasItems(project.findings)
    ? "#results"
    : project.dashboardPages?.length
      ? "#dashboard"
      : undefined;
  const hasData =
    hasValue(project.data?.source) ||
    hasValue(project.data?.type) ||
    hasValue(project.data?.rawRows) ||
    hasValue(project.data?.cleanedRows) ||
    Boolean(project.data?.tables?.length);
  const sections = [
    { id: "overview", label: "Overview", visible: true },
    { id: "business-questions", label: "Business Questions", visible: hasItems(project.questions) },
    { id: "data", label: "Data", visible: hasData },
    { id: "process", label: "Process", visible: Boolean(project.processSteps?.length) },
    { id: "metrics", label: "Key Metrics", visible: Boolean(project.metrics?.length) },
    { id: "dashboard", label: "Dashboard", visible: Boolean(project.dashboardPages?.length) },
    { id: "results", label: "Results", visible: hasItems(project.findings) },
    {
      id: "recommendations",
      label: "Recommendations",
      visible: hasItems(project.recommendations),
    },
    { id: "links", label: "Links & Files", visible: links.length > 0 },
  ].filter((section) => section.visible);

  return (
    <article className="mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-14">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Projects</span>
      </Link>

      <header className="mt-7 border-b border-rule pb-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
          {project.category}
        </p>
        <h1 className="mt-2 max-w-4xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {project.title}
        </h1>
        {hasValue(project.shortDescription) && (
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-secondary">
            {project.shortDescription}
          </p>
        )}

        {project.tools?.some(hasValue) && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools used">
            {project.tools.filter(hasValue).map((tool) => (
              <li
                key={tool}
                className="rounded-md border border-rule bg-surface px-2.5 py-1 text-xs text-ink-secondary"
              >
                {tool}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          )}
          {dashboardDemoUrl && (
            <a
              href={dashboardDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-rule bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Dashboard Demo
            </a>
          )}
          {viewResultHref && (
            <Link
              href={viewResultHref}
              className="inline-flex items-center gap-2 rounded-md border border-rule bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
            >
              View Result
            </Link>
          )}
        </div>

        <div className="mt-8">
          <ProjectImage
            src={project.thumbnail}
            alt={project.thumbnailAlt || `${project.title} dashboard`}
            placeholderLabel="Main dashboard"
            className="aspect-video w-full"
          />
        </div>
      </header>

      {project.atGlance && project.atGlance.length > 0 && (
        <section className="mt-7" aria-label="At a glance">
          <h2 className="sr-only">At a glance</h2>
          <dl
            className={`grid grid-cols-2 gap-3 ${
              project.atGlance.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
            }`}
          >
            {project.atGlance.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-rule bg-surface px-4 py-4 sm:px-5"
              >
                <dd className="text-2xl font-semibold tracking-tight text-ink">
                  {item.value}
                </dd>
                <dt className="mt-1 text-sm text-ink-muted">{item.label}</dt>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="mt-10 grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12">
        <aside className="hidden lg:block">
          <nav
            aria-label="On this page"
            className="sticky top-24 rounded-xl border border-rule bg-surface p-4"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              On this page
            </p>
            <ul className="space-y-1">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-md px-2.5 py-2 text-sm text-ink-secondary transition-colors hover:bg-accent-soft hover:text-accent"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 space-y-12">
          <section id="overview" aria-labelledby="overview-heading" className="scroll-mt-24">
            <h2 id="overview-heading" className="text-xl font-semibold text-ink">
              Overview
            </h2>
            {hasValue(project.shortDescription) && (
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                {project.shortDescription}
              </p>
            )}
            {hasValue(project.problem) && (
              <div className="mt-5 rounded-xl border border-accent/20 bg-accent-soft p-5">
                <h3 className="text-sm font-semibold text-ink">Problem</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {project.problem}
                </p>
              </div>
            )}
          </section>

          {hasItems(project.questions) && (
            <section
              id="business-questions"
              aria-labelledby="business-questions-heading"
              className="scroll-mt-24"
            >
              <h2 id="business-questions-heading" className="text-xl font-semibold text-ink">
                Business Questions
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.questions.filter(hasValue).map((question, index) => (
                  <li
                    key={question}
                    className="flex gap-3 rounded-xl border border-rule bg-surface p-4 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span className="font-mono text-xs font-medium text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{question}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {hasData && (
            <section id="data" aria-labelledby="data-heading" className="scroll-mt-24">
              <h2 id="data-heading" className="text-xl font-semibold text-ink">
                Data
              </h2>
              {hasValue(project.data?.source) && (
                <p className="mt-3 text-sm text-ink-secondary">
                  <span className="font-semibold text-ink">Source:</span> {project.data.source}
                </p>
              )}
              {hasValue(project.data?.type) && (
                <p className="mt-2 text-sm text-ink-secondary">
                  <span className="font-semibold text-ink">Dataset:</span> {project.data.type}
                </p>
              )}
              {(project.data?.rawRows ||
                project.data?.rawColumns ||
                project.data?.cleanedRows ||
                project.data?.cleanedColumns) && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {(project.data.rawRows || project.data.rawColumns) && (
                    <div className="rounded-xl border border-rule bg-surface p-5">
                      <h3 className="text-sm font-semibold text-ink">Raw file</h3>
                      <p className="mt-3 text-sm text-ink-secondary">
                        {project.data.rawRows && `${project.data.rawRows} rows`}
                        {project.data.rawColumns &&
                          `${project.data.rawRows ? " · " : ""}${project.data.rawColumns} columns`}
                      </p>
                      {hasValue(project.data.rawDescription) && (
                        <p className="mt-2 text-xs text-ink-muted">
                          {project.data.rawDescription}
                        </p>
                      )}
                    </div>
                  )}
                  {(project.data.cleanedRows || project.data.cleanedColumns) && (
                    <div className="rounded-xl border border-rule bg-surface p-5">
                      <h3 className="text-sm font-semibold text-ink">Cleaned file</h3>
                      <p className="mt-3 text-sm text-ink-secondary">
                        {project.data.cleanedRows &&
                          `${project.data.cleanedRows} rows`}
                        {project.data.cleanedColumns &&
                          `${project.data.cleanedRows ? " · " : ""}${project.data.cleanedColumns} columns`}
                      </p>
                      {hasValue(project.data.cleanedDescription) && (
                        <p className="mt-2 text-xs text-ink-muted">
                          {project.data.cleanedDescription}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
              {project.data?.tables && project.data.tables.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Source tables">
                  {project.data.tables.map((table) => (
                    <li
                      key={table}
                      className="rounded-md border border-rule bg-surface px-2.5 py-1 text-xs text-ink-secondary"
                    >
                      {table}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {project.processSteps && project.processSteps.length > 0 && (
            <section id="process" aria-labelledby="process-heading" className="scroll-mt-24">
              <h2 id="process-heading" className="text-xl font-semibold text-ink">
                Process
              </h2>
              {project.pipeline && project.pipeline.length > 0 && (
                <ol
                  aria-label="Analysis pipeline"
                  className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-rule bg-surface p-4"
                >
                  {project.pipeline.map((stage, index) => (
                    <li key={stage} className="flex items-center gap-2">
                      <span className="rounded-md bg-accent-soft px-3 py-2 text-sm font-medium text-ink">
                        {stage}
                      </span>
                      {index < project.pipeline!.length - 1 && (
                        <ArrowRight
                          className="h-4 w-4 text-ink-muted"
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  ))}
                </ol>
              )}
              <ol className="mt-5 space-y-4">
                {project.processSteps.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-xl border border-rule bg-surface p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold text-ink">
                        <span className="mr-2 font-mono text-xs text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {" "}{step.title}
                      </h3>
                      {hasValue(step.tools) && (
                        <span className="font-mono text-xs text-ink-muted">
                          {step.tools}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {step.description}
                    </p>
                    {step.details && step.details.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {step.details.map((detail) => (
                          <li
                            key={detail}
                            className="rounded-md border border-rule px-2.5 py-1 text-xs text-ink-secondary"
                          >
                            {detail}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {project.metrics && project.metrics.length > 0 && (
            <section id="metrics" aria-labelledby="metrics-heading" className="scroll-mt-24">
              <h2 id="metrics-heading" className="text-xl font-semibold text-ink">
                Key Metrics
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.metrics.map((metric) => (
                  <li
                    key={metric}
                    className="rounded-md border border-rule bg-surface px-3 py-2 text-sm text-ink-secondary"
                  >
                    {metric}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.dashboardPages && project.dashboardPages.length > 0 && (
            <section
              id="dashboard"
              aria-labelledby="dashboard-heading"
              className="scroll-mt-24"
            >
              <h2 id="dashboard-heading" className="text-xl font-semibold text-ink">
                Dashboard
              </h2>
              <div className="mt-4 grid gap-5 md:grid-cols-2">
                {project.dashboardPages.map((page) => (
                  <figure
                    key={page.title}
                    className="overflow-hidden rounded-xl border border-rule bg-surface"
                  >
                    <ProjectImage
                      src={page.image}
                      alt={page.alt || `${page.title} dashboard screenshot`}
                      placeholderLabel={`${page.title} dashboard`}
                      className="aspect-video w-full rounded-none border-0"
                      sizes="(min-width: 768px) 50vw, 100vw"
                    />
                    <figcaption className="p-4">
                      <h3 className="font-semibold text-ink">{page.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {page.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {hasItems(project.findings) && (
            <section id="results" aria-labelledby="results-heading" className="scroll-mt-24">
              <h2 id="results-heading" className="text-xl font-semibold text-ink">
                Results
              </h2>
              <ul className="mt-4 space-y-3">
                {project.findings.filter(hasValue).map((finding) => (
                  <li key={finding} className="rounded-lg border border-rule bg-surface p-4 text-sm leading-relaxed text-ink-secondary">
                    {finding}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {hasItems(project.recommendations) && (
            <section
              id="recommendations"
              aria-labelledby="recommendations-heading"
              className="scroll-mt-24"
            >
              <h2 id="recommendations-heading" className="text-xl font-semibold text-ink">
                Recommendations
              </h2>
              <ul className="mt-4 space-y-3">
                {project.recommendations.filter(hasValue).map((recommendation) => (
                  <li
                    key={recommendation}
                    className="rounded-lg border border-rule bg-surface p-4 text-sm leading-relaxed text-ink-secondary"
                  >
                    {recommendation}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {links.length > 0 && (
            <section id="links" aria-labelledby="links-heading" className="scroll-mt-24">
              <h2 id="links-heading" className="text-xl font-semibold text-ink">
                Links & Files
              </h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-rule bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      {link.kind === "github" ? (
                        <Github className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      )}
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
