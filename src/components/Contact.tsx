"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MotionSection } from "./MotionSection";

export function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Mail links remain available when clipboard access is blocked.
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    setSubmitted(true);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <MotionSection id="contact" className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">06 / Contact</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">Let&apos;s turn data into a decision.</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
            Open to fresher Data Analyst, Business Analyst, SQL Developer, and Business Intelligence opportunities.
          </p>

          <div className="mt-7 space-y-3">
            <div className="glass-card flex items-center justify-between rounded-xl p-4">
              <a href={`mailto:${personal.email}`} className="flex min-w-0 items-center gap-3 text-sm font-medium text-ink hover:text-accent">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span className="truncate">{personal.email}</span>
              </a>
              <button type="button" onClick={handleCopy} className="ml-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule text-ink-muted hover:text-accent" aria-label="Copy email address">
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
            <a href={personal.linkedinUrl} target="_blank" rel="noopener noreferrer" className="glass-card flex items-center gap-3 rounded-xl p-4 text-sm text-ink-secondary hover:text-accent">
              <Linkedin className="h-4 w-4 text-accent" />
              LinkedIn
            </a>
            <a href={personal.githubUrl} target="_blank" rel="noopener noreferrer" className="glass-card flex items-center gap-3 rounded-xl p-4 text-sm text-ink-secondary hover:text-accent">
              <Github className="h-4 w-4 text-accent" />
              GitHub
            </a>
            <div className="glass-card flex items-center gap-3 rounded-xl p-4 text-sm text-ink-secondary">
              <MapPin className="h-4 w-4 text-accent" />
              {personal.location}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 sm:p-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-xs font-medium text-ink-secondary">
              Name
              <input name="name" required minLength={2} className="mt-2 h-11 w-full rounded-lg border border-rule bg-surface px-3 text-sm text-ink outline-none focus:border-accent" placeholder="Your name" />
            </label>
            <label className="text-xs font-medium text-ink-secondary">
              Email
              <input name="email" type="email" required className="mt-2 h-11 w-full rounded-lg border border-rule bg-surface px-3 text-sm text-ink outline-none focus:border-accent" placeholder="you@company.com" />
            </label>
          </div>
          <label className="mt-5 block text-xs font-medium text-ink-secondary">
            Message
            <textarea name="message" required minLength={10} rows={6} className="mt-2 w-full resize-y rounded-lg border border-rule bg-surface px-3 py-3 text-sm text-ink outline-none focus:border-accent" placeholder="Tell me about the role or project..." />
          </label>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <button type="submit" className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 text-sm font-medium text-white hover:bg-accent-hover">
              Send message
            </button>
            {submitted && <p className="text-xs text-emerald-600 dark:text-emerald-400">Opening your email app...</p>}
          </div>
        </form>
      </div>
    </MotionSection>
  );
}
