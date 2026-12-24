"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { personal } = portfolioData;
  const prefersReducedMotion = useReducedMotion();
  const roles = ["Data Analyst", "Power BI Developer", "SQL Storyteller", "Insight Builder"];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % roles.length), 2200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, roles.length]);

  const containerMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, ease: "easeOut" },
      };

  return (
    <section
      id="home"
      className="hero-grid relative overflow-hidden"
    >
      <div className="hero-glow" aria-hidden="true" />
      <motion.div {...containerMotion} className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1fr_390px]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {personal.availability}
          </div>

          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">{personal.heroIntro}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            {personal.fullName}
          </h1>

          <div className="mt-4 min-h-14">
            <motion.p
              key={roles[roleIndex]}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-accent via-cyan-500 to-violet-500 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl"
            >
              {roles[roleIndex]}
            </motion.p>
          </div>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-secondary">
            {personal.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={personal.resumeFile}
              download={personal.resumeDownloadName}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-rule bg-surface/80 px-5 py-2.5 text-sm font-medium text-ink backdrop-blur transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
            >
              Hire Me / Contact
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              ["2", "Projects"],
              ["3", "Internships"],
              ["8", "SQL domains"],
              ["13", "DAX measures"],
              ["8.23", "CGPA"],
            ].map(([value, label]) => (
              <div key={label} className="glass-card rounded-xl p-3 text-center">
                <p className="text-lg font-semibold text-ink">{value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-ink-muted">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-ink-secondary">
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{personal.email}</span>
            </a>
          </div>
        </div>

        <div className="relative hidden lg:block" aria-label="Analytics skills preview">
          <div className="glass-card relative aspect-[4/3] overflow-hidden rounded-3xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-ink-muted">Insight pipeline</p>
                <p className="mt-1 text-lg font-semibold text-ink">Live analysis</p>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>
            <div className="mt-8 flex h-44 items-end gap-3">
              {[35, 58, 48, 72, 62, 88, 76, 94].map((height, index) => (
                <motion.span
                  key={index}
                  initial={prefersReducedMotion ? false : { height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ delay: index * 0.06, duration: 0.45 }}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-accent/40 to-cyan-400"
                />
              ))}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {["SQL", "BI", "EDA"].map((label) => (
                <span key={label} className="rounded-lg border border-rule bg-surface/70 px-2 py-2 text-center font-mono text-[11px] text-ink-secondary">
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
