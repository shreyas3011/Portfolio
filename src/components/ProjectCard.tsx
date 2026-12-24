import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-lg border border-rule bg-surface p-5">
      <div>
        {project.thumbnail && (
          <div className="mb-5 overflow-hidden rounded-md border border-rule bg-paper">
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt || `${project.title} preview`}
              width={640}
              height={360}
              className="h-44 w-full object-cover"
            />
          </div>
        )}

        <p className="text-sm font-medium text-accent">{project.category}</p>

        <h2 className="mt-2 text-lg font-semibold tracking-tight text-ink">
          <Link
            href={`/projects/${project.slug}`}
            prefetch
            className="transition-colors hover:text-accent"
          >
            {project.title}
          </Link>
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          {project.shortDescription}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-rule px-2.5 py-1 text-xs text-ink-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4 text-sm">
        <Link
          href={`/projects/${project.slug}`}
          prefetch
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
          ) : null}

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
