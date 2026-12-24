import type { Metadata } from "next";
import { About } from "@/components/About";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Shreyas Mahangade's background, education, and career direction.",
};

export default function AboutPage() {
  return <About />;
}
