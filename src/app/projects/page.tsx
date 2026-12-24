import type { Metadata } from "next";
import { Projects } from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects in data analytics and AI/ML.",
};

export default function ProjectsPage() {
  return <Projects />;
}
