import { portfolioData } from "@/data/portfolio";
import {
  BarChart3,
  BrainCircuit,
  Database,
  ExternalLink,
  Github,
  LineChart,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";

export function About() {
  const { about, personal } = portfolioData;

  return (
    <section
      id="about"
      className="mx-auto max-w-5xl px-6 py-16 sm:px-8 sm:py-20"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,.85fr)]">
        <div className="about-copy">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
            My story
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">About</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-secondary">
            {about.summary}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary">
            {about.careerDirection}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-rule bg-surface p-6">
          <div className="about-orb absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
          <p className="relative font-mono text-xs uppercase tracking-[0.14em] text-accent">What I bring</p>
          <div className="relative mt-5 grid grid-cols-2 gap-3">
            {[
              { icon: Database, label: "Data cleaning & SQL" },
              { icon: BarChart3, label: "BI & dashboards" },
              { icon: LineChart, label: "Statistical analysis" },
              { icon: BrainCircuit, label: "Applied ML" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="about-card rounded-xl border border-rule bg-paper p-4">
                <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                <p className="mt-3 text-sm font-medium text-ink-secondary">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ["01", "Collect", "Clean, validate, and prepare reliable datasets."],
          ["02", "Analyze", "Explore patterns, trends, drivers, and anomalies."],
          ["03", "Communicate", "Build clear dashboards and actionable recommendations."],
        ].map(([number, title, text]) => (
          <article key={title} className="about-step rounded-xl border border-rule bg-surface p-5">
            <p className="font-mono text-xs text-accent">{number}</p>
            <h2 className="mt-3 font-semibold text-ink">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{text}</p>
          </article>
        ))}
      </div>

      <address className="mt-8 rounded-xl border border-rule bg-surface p-5 not-italic">
        <h2 className="font-semibold text-ink">Connect</h2>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
          <li>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {personal.email}
            </a>
          </li>
          <li>
            <a
              href={`tel:${personal.mobileNumber}`}
              className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-accent"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {personal.mobileDisplay}
            </a>
          </li>
          <li>
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-accent"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          </li>
          <li>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-accent"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={personal.naukriUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-accent"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Naukri
            </a>
          </li>
        </ul>
      </address>
    </section>
  );
}
