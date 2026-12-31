import type { Metadata } from "next";
import { Suspense } from "react";
import { Projects } from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects in data analytics and AI/ML.",
};

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 sm:py-16" />}>
      <Projects />
    </Suspense>
  );
}
