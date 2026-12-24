import type { Metadata } from "next";
import { Experience } from "@/components/Experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional experience in data science, machine learning, and analytics.",
};

export default function ExperiencePage() {
  return <Experience />;
}
