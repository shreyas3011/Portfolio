import { portfolioData } from "@/data/portfolio";
import { MotionSection } from "./MotionSection";

export function Experience() {
  const { experience } = portfolioData;

  return (
    <MotionSection
      id="experience"
      className="mx-auto max-w-5xl border-t border-rule px-6 py-16 sm:px-8 sm:py-20"
    >
      <div className="grid gap-10 md:grid-cols-[200px_1fr]">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
            04 / Experience
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
            Internships
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Industry experience across Data Science, Machine Learning, and Knowledge Graphs.
          </p>
        </div>

        <div className="relative space-y-8 border-l border-rule pl-6 sm:pl-8">
          {experience.map((item) => (
            <article key={`${item.company}-${item.startDate}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-paper sm:-left-[37px]"
              />

              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-base font-semibold text-ink">{item.role}</h3>
                  <p className="text-sm font-medium text-accent">{item.company}</p>
                </div>

                <div className="font-mono text-xs text-ink-muted sm:text-right">
                  <p>
                    {item.startDate} – {item.endDate}
                  </p>
                  <p className="mt-0.5">
                    {item.location} · {item.employmentType}
                  </p>
                </div>
              </div>

              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-secondary">
                {item.responsibilities.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tools and technologies">
                {item.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-rule bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
