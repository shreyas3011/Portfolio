"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Download, Mail, Phone, X } from "lucide-react";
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
      <section id="home" className="hero-section relative overflow-hidden border-b border-rule">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,.85fr)]">
            <div className="hero-content max-w-3xl">
              <p className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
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
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
              >
                View Resume
              </button>
                <Link
                  href="/projects"
                  prefetch
                  className="inline-flex min-h-[44px] items-center rounded-md border border-rule bg-surface/80 px-5 py-2.5 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                >
                  Explore work
                </Link>
              </div>
              <address className="mt-6 flex flex-wrap gap-x-5 gap-y-3 not-italic">
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {personal.email}
                </a>
                <a
                  href={`tel:${personal.mobileNumber}`}
                  className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-accent"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {personal.mobileDisplay}
                </a>
              </address>
            </div>

            <div className="hero-visual relative mx-auto w-full max-w-md lg:max-w-none" aria-label="Data analyst working with analytics dashboards">
              <div className="absolute -inset-8 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
              <Image
                src="/images/data-analyst.svg"
                alt="Illustration of a data analyst analyzing charts and dashboards"
                width={560}
                height={520}
                className="relative h-auto w-full drop-shadow-2xl"
                priority
              />
              <div className="floating-stat absolute right-0 top-8 rounded-xl border border-rule bg-surface/95 px-3 py-2 shadow-lg">
                <p className="font-mono text-[10px] uppercase text-ink-muted">Insights</p>
                <p className="mt-1 text-sm font-semibold text-accent">Turn data into decisions</p>
              </div>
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
