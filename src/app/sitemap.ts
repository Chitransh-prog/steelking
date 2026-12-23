import type { MetadataRoute } from "next";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const data = getPublicStoreData();
  const baseUrl = buildBaseSiteUrl(data.seo);
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/catalog`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/solutions`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/faq`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = data.categories.map((cat) => ({
    url: `${baseUrl}/catalog/${cat.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const productRoutes: MetadataRoute.Sitemap = data.products.map((prod) => ({
    url: `${baseUrl}/products/${prod.slug}`,
    lastModified: new Date(prod.updatedAt || now),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const customPageRoutes: MetadataRoute.Sitemap = data.pages
    .filter((p) => p.slug !== "solutions" && p.slug !== "services")
    .map((p) => ({
      url: `${baseUrl}/pages/${p.slug}`,
      lastModified: new Date(p.updatedAt || now),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...customPageRoutes];
}

