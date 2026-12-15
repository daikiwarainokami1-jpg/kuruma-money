import type { MetadataRoute } from "next";
import { SITE_CONFIG, TOOLS } from "@/config/site";
import { GUIDES } from "@/config/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-15";
  const base = SITE_CONFIG.url.replace(/\/$/, "");

  return [
    {
      url: `${base}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...TOOLS.map((tool) => ({
      url: `${base}${tool.href}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    {
      url: `${base}/guides`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...GUIDES.map((guide) => ({
      url: `${base}/guides/${guide.slug}`,
      lastModified: guide.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${base}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${base}/privacy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
