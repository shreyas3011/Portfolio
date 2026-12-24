import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://shreyasmahangade.dev";
  const staticRoutes = portfolioData.navigation.map((item) => ({
    url: `${baseUrl}${item.href}`,
    lastModified: new Date(),
  }));
  const projectRoutes = portfolioData.projects.filter((project) => !project.placeholder).map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
  }));
  return [...staticRoutes, ...projectRoutes];
}
