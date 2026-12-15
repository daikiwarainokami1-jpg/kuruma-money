import type { MetadataRoute } from "next";
import { SITE_CONFIG, TOOLS } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-14";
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
