import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="glass-card group flex flex-col justify-between rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-accent/40">
      <div>
        {project.thumbnail && (
          <div className="mb-5 overflow-hidden rounded border border-rule bg-paper">
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt || `${project.title} preview`}
              width={640}
              height={360}
              className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium text-accent">
            {project.category}
          </span>
          {project.placeholder && (
            <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Projects in progress
            </span>
          )}
        </div>

        <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
          {project.shortDescription}
        </p>

        <dl className="mt-4 space-y-2.5 border-t border-rule pt-4 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Problem & Objective
            </dt>
            <dd className="mt-0.5 text-ink-secondary">{project.problemObjective}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Contribution
            </dt>
            <dd className="mt-0.5 text-ink-secondary">{project.contributionSummary}</dd>
          </div>
        </dl>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4 text-sm">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-accent-hover"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-xs text-ink-secondary">
          {project.repositoryUrl ? (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : (
            <span className="font-mono text-[11px] text-ink-muted">
              Repository link pending
            </span>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
