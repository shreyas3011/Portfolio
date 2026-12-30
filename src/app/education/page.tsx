import type { Metadata } from "next";
import { Eye, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Education",
  description: "Education and academic background of Shreyas Mahangade.",
};

export default function EducationPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:px-8 sm:py-20">
      <div className="mb-10">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
          Education
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
          Academic background
        </h1>
      </div>

      <div className="space-y-4">
        {portfolioData.about.education.map((item) => (
          <article
            key={`${item.degree}-${item.institution}`}
            className="rounded-xl border border-rule bg-surface p-5 sm:p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-ink">{item.degree}</h2>
                  <p className="mt-1 text-sm text-ink-secondary">{item.institution}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:justify-end">
                <span className="rounded-md border border-rule px-3 py-1.5 font-mono text-xs text-ink-muted">
                  {item.period}
                </span>
                <span className="rounded-md border border-accent-border bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">
                  {item.grade}
                </span>
                {item.documentUrl ? (
                  <a
                    href={item.documentUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-rule px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    View documents
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Document to be added"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-rule px-3 py-1.5 text-xs font-medium text-ink-muted opacity-60"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    View documents
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
