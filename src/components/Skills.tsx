import { portfolioData } from "@/data/portfolio";

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-5xl px-6 py-16 sm:px-8 sm:py-20"
    >
      <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
        Technical toolkit
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">Skills</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {portfolioData.skills.map((group, index) => (
          <article
            key={group.category}
            className="skill-card rounded-xl border border-rule bg-surface p-5 sm:p-6"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-ink">{group.category}</h2>
              <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-rule bg-paper px-3 py-2 text-sm text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
