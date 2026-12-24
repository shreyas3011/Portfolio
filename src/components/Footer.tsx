import Link from "next/link";
import { ArrowUp, Download, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { personal, navigation } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-rule bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-ink">{personal.fullName}</p>
            <p className="mt-1 text-xs text-ink-muted">{personal.footerTagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {navigation.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="text-xs text-ink-secondary transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-rule pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {currentYear} {personal.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <a href={personal.resumeFile} download={personal.resumeDownloadName} className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent">
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
            <a href={`mailto:${personal.email}`} className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent">
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
          <a href="#main-content" aria-label="Back to top" className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-rule bg-surface text-ink shadow-lg transition-colors hover:border-accent/50 hover:text-accent">
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
