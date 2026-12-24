import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Shreyas Mahangade about data analytics and data science opportunities.",
};

export default function ContactPage() {
  return <Contact />;
}
