import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${portfolioData.personal.fullName} — ${portfolioData.personal.professionalTitle}.`,
};

export default function ResumePage() {
  const { personal } = portfolioData;

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 sm:px-8 sm:py-14">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={personal.resumeFile}
            download={personal.resumeDownloadName}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
          <a
            href={personal.resumeFile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-rule bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent/40 hover:text-accent"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Open in new tab</span>
          </a>
        </div>
      </div>
      <iframe
        title={`${personal.fullName} resume PDF`}
        src={`${personal.resumeFile}#view=FitH`}
        className="h-[78vh] w-full rounded-xl border border-rule bg-surface"
      />
    </div>
  );
}
