import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section
      id="certifications"
      className="mx-auto max-w-5xl space-y-4 px-6 py-16 sm:px-8 sm:py-20"
    >
      {certifications.map((cert) => (
        <article
          key={cert.title}
          className="rounded-xl border border-rule bg-surface p-5 sm:p-6"
        >
          {cert.image && (
            <div className="mb-4 overflow-hidden rounded border border-rule bg-paper sm:max-w-sm">
              <Image
                src={cert.image}
                alt={`${cert.title} certificate`}
                width={400}
                height={260}
                className="h-32 w-full object-cover"
              />
            </div>
          )}

          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <Award className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h2 className="text-base font-semibold text-ink">{cert.title}</h2>
                <p className="mt-1 text-sm text-ink-secondary">{cert.organization}</p>
              </div>
            </div>
            {cert.completionDate && (
              <span className="shrink-0 text-sm text-ink-muted">{cert.completionDate}</span>
            )}
          </div>

          <ul className="mt-4 flex flex-wrap gap-2">
            {cert.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-md border border-rule px-2.5 py-1 text-xs text-ink-muted"
              >
                {skill}
              </li>
            ))}
          </ul>

          {cert.credentialUrl ? (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-md border border-rule px-4 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
            >
              View Documents
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Documents will be added later"
              className="mt-5 inline-flex min-h-10 cursor-not-allowed items-center gap-2 rounded-md border border-rule px-4 py-2 text-sm font-medium text-ink-muted opacity-60"
            >
              View Documents
            </button>
          )}
        </article>
      ))}
    </section>
  );
}
