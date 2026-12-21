import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { WORKS } from "@/lib/works";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-13");

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...WORKS.map((work) => ({
      url: `${SITE_URL}/cases/${work.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
