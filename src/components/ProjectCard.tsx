import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

function hasValue(value?: string): value is string {
  return Boolean(value?.trim() && !/^\[ADD(?:\s*:[^\]]*)?\]$/i.test(value.trim()));
}

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const caseStudyHref = `/projects/${project.slug}`;
  const thumbnail = hasValue(project.thumbnail) ? project.thumbnail : undefined;
  const tools = (project.tools ?? project.stack ?? []).filter(hasValue).slice(0, 5);
  const cardSummary =
    project.cardDescription ?? project.problem ?? project.shortDescription;

  return (
    <article className="flex h-full min-w-0 flex-col justify-between rounded-lg border border-rule bg-surface p-5">
      <div>
        {thumbnail && (
          <div className="mb-5 overflow-hidden rounded-md border border-rule bg-paper">
            <Image
              src={thumbnail}
              alt={project.thumbnailAlt || `${project.title} preview`}
              width={640}
              height={360}
              sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="h-44 w-full object-cover"
            />
          </div>
        )}

        <p className="text-sm font-medium text-accent">{project.category}</p>

        <h2 className="mt-2 text-lg font-semibold tracking-tight text-ink">
          {project.title}
        </h2>

        {hasValue(cardSummary) && (
          <p className="mt-3 truncate text-sm leading-relaxed text-ink-secondary">
            {cardSummary}
          </p>
        )}

        {tools.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
            {tools.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-rule px-2.5 py-1 text-xs text-ink-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-5 border-t border-rule pt-4">
        <Link
          href={caseStudyHref}
          prefetch
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          <span>View Project</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
