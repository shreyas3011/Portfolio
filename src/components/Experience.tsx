import { portfolioData } from "@/data/portfolio";
import Image from "next/image";

export function Experience() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="mx-auto max-w-5xl space-y-5 px-6 py-16 sm:px-8 sm:py-20"
    >
      {experience.map((item) => (
        <article
          key={`${item.company}-${item.startDate}`}
          className="rounded-xl border border-rule bg-surface p-5 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div className="flex items-start gap-3">
              {item.logoUrl && (
                <a
                  href={item.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.company} on LinkedIn`}
                  className="shrink-0"
                >
                  <Image
                    src={item.logoUrl}
                    alt={`${item.company} logo`}
                    width={44}
                    height={44}
                    className="rounded-md border border-rule object-contain"
                  />
                </a>
              )}
              <div>
              <h2 className="text-lg font-semibold text-ink">{item.role}</h2>
              <p className="mt-1 text-sm font-medium text-accent">
                {item.companyUrl ? (
                  <a
                    href={item.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {item.company}
                  </a>
                ) : (
                  item.company
                )}
              </p>
              </div>
            </div>
            <div className="text-sm text-ink-muted sm:text-right">
              <p>
                {item.startDate} – {item.endDate}
                {item.duration && ` (${item.duration})`}
              </p>
              {(item.location || item.workMode || item.employmentType) && (
                <p className="mt-1">
                  {[item.location, item.workMode, item.employmentType]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              )}
            </div>
          </div>

          {(item.positionUrl || item.skillsUrl) && (
            <ul className="mt-4 flex flex-wrap gap-4 text-sm">
              {item.positionUrl && (
                <li>
                  <a
                    href={item.positionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent hover:underline"
                  >
                    View position
                  </a>
                </li>
              )}
              {item.skillsUrl && (
                <li>
                  <a
                    href={item.skillsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent hover:underline"
                  >
                    View skills
                  </a>
                </li>
              )}
            </ul>
          )}

          {item.responsibilities.length > 0 && (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-secondary">
              {item.responsibilities.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}

          {item.skillsSummary && (
            <p className="mt-4 text-sm text-ink-secondary">
              <span className="font-medium text-ink">Skills:</span> {item.skillsSummary}
            </p>
          )}

          {item.technologies.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tools and technologies">
              {item.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-rule px-2.5 py-1 text-xs text-ink-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </section>
  );
}
