import { GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MotionSection } from "./MotionSection";

export function About() {
  const { about } = portfolioData;

  return (
    <MotionSection
      id="about"
      className="mx-auto max-w-5xl border-t border-rule px-6 py-16 sm:px-8 sm:py-20"
    >
      <div className="grid gap-10 md:grid-cols-[200px_1fr]">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
            01 / About
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
            Background
          </h2>
        </div>

        <div className="space-y-6">
          <div className="space-y-4 text-base leading-relaxed text-ink-secondary">
            <p>{about.summary}</p>
            <p>{about.focusAreas}</p>
            <p>{about.careerDirection}</p>
          </div>

          <div className="rounded-lg border border-rule bg-surface p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-accent">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Education</span>
            </div>

            <div className="mt-3 space-y-3">
              {about.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <h3 className="text-base font-medium text-ink">{edu.degree}</h3>
                    <p className="text-sm text-ink-secondary">{edu.institution}</p>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs text-ink-muted sm:text-right">
                    <span>{edu.period}</span>
                    <span className="rounded border border-accent-border bg-accent-soft px-2 py-0.5 font-medium text-accent">
                      {edu.grade}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
