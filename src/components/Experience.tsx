import { portfolioData } from "@/data/portfolio";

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
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
            <div>
              <h2 className="text-lg font-semibold text-ink">{item.role}</h2>
              <p className="mt-1 text-sm font-medium text-accent">{item.company}</p>
            </div>
            <div className="text-sm text-ink-muted sm:text-right">
              <p>
                {item.startDate} – {item.endDate}
              </p>
              <p className="mt-1">{item.location} · {item.employmentType}</p>
            </div>
          </div>

          {item.responsibilities.length > 0 && (
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-secondary">
              {item.responsibilities.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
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
