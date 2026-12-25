import type { MetadataRoute } from "next";
import { SITE_CONFIG, TOOLS } from "@/config/site";
import { GUIDES } from "@/config/guides";
import { CAR_MODELS } from "@/config/cars";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-25";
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
      url: `${base}/cars`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...CAR_MODELS.map((car) => ({
      url: `${base}/cars/${car.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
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
      url: `${base}/contact`,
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
