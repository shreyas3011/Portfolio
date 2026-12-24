import type { Metadata } from "next";
import { Projects } from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected data analytics, business intelligence, and machine learning projects.",
};

export default function ProjectsPage() {
  return <Projects />;
}
