import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const preview = process.env.VERCEL_ENV === "preview";

  const openBots = ["Googlebot", "YandexBot", "GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot"];

  return {
    rules: preview
      ? { userAgent: "*", disallow: "/" }
      : [
          { userAgent: "*", allow: "/" },
          ...openBots.map((userAgent) => ({ userAgent, allow: "/" })),
        ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
