import { portfolioData } from "@/data/portfolio";

export function Skills() {
  const skills = portfolioData.skills
    .flatMap((group) => group.items)
    .filter((skill, index, allSkills) => allSkills.indexOf(skill) === index);

  return (
    <section
      id="skills"
      className="mx-auto max-w-5xl px-6 py-16 sm:px-8 sm:py-20"
    >
      <h1 className="text-3xl font-semibold tracking-tight text-ink">Skills</h1>
      <ul className="mt-6 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-md border border-rule bg-surface px-3 py-2 text-sm text-ink-secondary"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
