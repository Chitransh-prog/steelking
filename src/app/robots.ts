import type { MetadataRoute } from "next";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const { seo } = getPublicStoreData();
  const baseUrl = buildBaseSiteUrl(seo);

  const aiCrawlers = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
    "CCBot",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/admin"],
      },
      ...aiCrawlers.map((ua) => ({
        userAgent: ua,
        allow: seo.robotsAllowAiCrawlers ? "/" : [],
        disallow: seo.robotsAllowAiCrawlers ? ["/admin", "/api/admin"] : "/",
      })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}

