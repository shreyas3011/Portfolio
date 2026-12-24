"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-rule bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>Print / Save as PDF</span>
    </button>
  );
}
