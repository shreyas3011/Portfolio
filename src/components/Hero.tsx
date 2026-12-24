"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDownRight, Download, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { personal } = portfolioData;
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    if (!resumeOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setResumeOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [resumeOpen]);

  return (
    <>
      <section id="home" className="border-b border-rule">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <div className="max-w-3xl">
            <p className="mb-6 text-sm font-medium text-emerald-400">
              {personal.availability}
            </p>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {personal.heroIntro}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
              {personal.fullName}
            </h1>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-ink-secondary sm:text-3xl">
              {personal.professionalTitle}
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-secondary">
              {personal.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                prefetch
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-rule bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
              >
                View Resume
              </button>
            </div>
          </div>
        </div>
      </section>

      {resumeOpen && (
        <div className="fixed inset-0 z-[80] bg-surface">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-dialog-title"
            className="flex h-screen w-full flex-col"
          >
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-rule px-4 py-3 sm:px-6">
              <h2 id="resume-dialog-title" className="text-lg font-semibold text-ink">
                Resume
              </h2>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                aria-label="Close resume preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule text-ink-secondary hover:text-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <iframe
              title={`${personal.fullName} resume PDF`}
              src={`${personal.resumeFile}#view=FitH`}
              className="min-h-0 flex-1 border-b border-rule bg-white"
            />
            <div className="shrink-0 border-t border-rule px-4 py-3 sm:px-6">
              <a
                href={personal.resumeFile}
                download={personal.resumeDownloadName}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
