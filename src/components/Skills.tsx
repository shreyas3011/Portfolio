import { portfolioData } from "@/data/portfolio";
import { MotionSection } from "./MotionSection";

export function Skills() {
  const { skills } = portfolioData;

  return (
    <MotionSection
      id="skills"
      className="mx-auto max-w-5xl border-t border-rule px-6 py-16 sm:px-8 sm:py-20"
    >
      <div className="grid gap-10 md:grid-cols-[200px_1fr]">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
            02 / Skills
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
            Technical Stack
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Core languages, BI tools, statistical methods, and AI/ML frameworks.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-lg border border-rule bg-surface p-5"
            >
              <h3 className="text-sm font-semibold text-ink">{group.category}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-rule bg-paper px-2.5 py-1 text-xs text-ink-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
