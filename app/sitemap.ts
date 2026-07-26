import type { MetadataRoute } from "next";
import { featuredComponents } from "@/lib/components-data";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/components", "/search", "/pricing"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const componentRoutes = featuredComponents.map((component) => ({
    url: `${siteUrl}/component/${component.slug}`,
    lastModified: new Date(component.uploadDate),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...componentRoutes];
}
