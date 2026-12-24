import type { Metadata } from "next";
import { Certifications } from "@/components/Certifications";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Data analytics, SQL, data science, and machine learning certifications.",
};

export default function CertificationsPage() {
  return <Certifications />;
}
