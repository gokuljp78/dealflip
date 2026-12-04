import type { CountryCode } from "@/config/site";
import {
  isAmazonLiveConfigured,
  searchAmazonLiveProducts,
} from "@/lib/amazon-api";
import { filterProducts, type ToyProduct } from "@/lib/catalog";

export interface CatalogResult {
  products: ToyProduct[];
  source: "live" | "catalog";
}

export async function getLiveOrCatalogProducts(opts: {
  country: CountryCode;
  budget?: number;
  age?: string;
  occasion?: string;
  category?: string;
  q?: string;
}): Promise<CatalogResult> {
  if (isAmazonLiveConfigured()) {
    const keywordParts = opts.q ? [opts.q] : ["kids toys"];
    if (opts.category) keywordParts.push(opts.category.replace(/-/g, " "));
    if (opts.age) keywordParts.push(opts.age.replace(/-/g, " "));
    if (opts.occasion) keywordParts.push(opts.occasion.replace(/-/g, " "));

    const liveItems = await searchAmazonLiveProducts({
      country: opts.country,
      keywords: keywordParts.join(" "),
      maxPrice: opts.budget,
      itemCount: 10,
    });

    if (liveItems.length > 0) {
      const mapped: ToyProduct[] = liveItems.map((item) => ({
        id: item.asin,
        slug: item.asin.toLowerCase(),
        name: item.title,
        ageGroups: opts.age ? [opts.age] : ["kids-5-7"],
        occasions: opts.occasion ? [opts.occasion] : ["birthday"],
        category: opts.category || "stem-building",
        shortPitch: `Live listing from Amazon (${item.displayPrice}).`,
        whyParentsLoveIt: "Real-time availability and live pricing from Amazon.",
        imageUrl: item.imageUrl,
        badge: "Live on Amazon",
        published: true,
        createdAt: new Date().toISOString(),
        markets: {
          [opts.country]: {
            available: true,
            price: item.price,
            asin: item.asin,
          },
        },
      }));

      return { products: mapped, source: "live" };
    }
  }

  return {
    products: filterProducts(opts),
    source: "catalog",
  };
}
