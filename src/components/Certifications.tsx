import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MotionSection } from "./MotionSection";

export function Certifications() {
  const { certifications } = portfolioData;

  return (
    <MotionSection
      id="certifications"
      className="mx-auto max-w-5xl border-t border-rule px-6 py-16 sm:px-8 sm:py-20"
    >
      <div className="grid gap-10 md:grid-cols-[200px_1fr]">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
            05 / Certifications
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
            Credentials
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Verified training and specializations in SQL, Data Analytics, and Machine Learning.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <article
              key={cert.title}
              className="flex flex-col justify-between rounded-lg border border-rule bg-surface p-5"
            >
              <div>
                {cert.image && (
                  <div className="mb-4 overflow-hidden rounded border border-rule bg-paper">
                    <Image
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      width={400}
                      height={260}
                      className="h-32 w-full object-cover"
                    />
                  </div>
                )}

                <div className="flex items-start justify-between gap-2">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {cert.completionDate && (
                    <span className="font-mono text-xs text-ink-muted">
                      {cert.completionDate}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-sm font-semibold leading-snug text-ink">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs text-ink-secondary">{cert.organization}</p>

                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded border border-rule bg-paper px-2 py-0.5 text-[11px] text-ink-secondary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              {cert.credentialUrl && (
                <div className="mt-4 border-t border-rule pt-3">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
