import type { MetadataRoute } from "next";
import { MARKETS, SITE_CONFIG } from "@/config/site";
import { getAllProducts } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const products = getAllProducts(false);
  const allTiers = Array.from(
    new Set([...MARKETS.IN.budgetTiers, ...MARKETS.US.budgetTiers])
  );

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    ...allTiers.map((tier) => ({
      url: `${base}/under/${tier}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${base}/toys/${p.slug}`,
    lastModified: new Date(p.createdAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
