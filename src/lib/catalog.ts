import fs from "node:fs";
import path from "node:path";
import type { CountryCode } from "@/config/site";

export interface MarketListing {
  available: boolean;
  price: number;
  mrp?: number;
  asin?: string;
}

export interface ProductVariant {
  name: string;
  note?: string;
  markets: Partial<Record<CountryCode, MarketListing>>;
}

export interface ToyProduct {
  id: string;
  slug: string;
  name: string;
  brand?: string;
  rating?: number;
  reviewCount?: string;
  prime?: boolean;
  ageGroups: string[];
  occasions: string[];
  category: string;
  shortPitch: string;
  whyParentsLoveIt: string;
  imageUrl?: string;
  badge?: string;
  published: boolean;
  createdAt: string;
  markets: Partial<Record<CountryCode, MarketListing>>;
  variants?: ProductVariant[];
}

const CATALOG_PATH = path.join(process.cwd(), "src", "data", "catalog.json");

export function getAllProducts(includeUnpublished = false): ToyProduct[] {
  const raw = fs.readFileSync(CATALOG_PATH, "utf-8");
  const items = JSON.parse(raw) as ToyProduct[];
  const filtered = includeUnpublished ? items : items.filter((p) => p.published);
  return filtered.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getProductBySlug(slug: string): ToyProduct | undefined {
  return getAllProducts(false).find((p) => p.slug === slug);
}

export function filterProducts(opts: {
  country: CountryCode;
  budget?: number;
  age?: string;
  occasion?: string;
  category?: string;
  q?: string;
}): ToyProduct[] {
  let items = getAllProducts(false).filter(
    (p) => p.markets?.[opts.country]?.available
  );

  if (opts.budget) {
    items = items.filter(
      (p) => (p.markets[opts.country]?.price ?? Infinity) <= opts.budget!
    );
  }
  if (opts.age) {
    items = items.filter((p) => p.ageGroups.includes(opts.age!));
  }
  if (opts.occasion) {
    items = items.filter((p) => p.occasions.includes(opts.occasion!));
  }
  if (opts.category) {
    items = items.filter((p) => p.category === opts.category);
  }
  if (opts.q) {
    const query = opts.q.toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.shortPitch.toLowerCase().includes(query) ||
        p.whyParentsLoveIt.toLowerCase().includes(query)
    );
  }

  return items.sort(
    (a, b) =>
      (a.markets[opts.country]?.price ?? 0) -
      (b.markets[opts.country]?.price ?? 0)
  );
}

export function saveProducts(items: ToyProduct[]): void {
  fs.writeFileSync(CATALOG_PATH, JSON.stringify(items, null, 2), "utf-8");
}
