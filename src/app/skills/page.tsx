import type { Metadata } from "next";
import { Skills } from "@/components/Skills";

export const metadata: Metadata = {
  title: "Skills",
  description: "Data analytics, business intelligence, programming, and machine learning skills.",
};

export default function SkillsPage() {
  return <Skills />;
}
