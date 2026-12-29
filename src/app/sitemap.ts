import type { MetadataRoute } from "next";
import { articles } from "@/lib/exetatest";
import { SITE_URL } from "@/lib/site";

const lastModified = "2026-12-29";

export default function sitemap(): MetadataRoute.Sitemap {
  const articleEntries = articles.flatMap((article) => [
    {
      url: `${SITE_URL}/resources/${article.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/resources/${article.slug}?lang=en`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
  ]);

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/?lang=en`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: "2026-12-27",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-of-service`,
      lastModified: "2026-12-27",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/delete-data-request`,
      lastModified: "2026-12-27",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...articleEntries,
  ];
}
