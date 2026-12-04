/**
 * Central site & multi-country affiliate configuration.
 * Connect your domain, Amazon Associates tags (India & USA), and analytics
 * in `.env.local` or update the defaults here.
 */

export type CountryCode = "IN" | "US";

export interface MarketConfig {
  code: CountryCode;
  label: string;
  flag: string;
  currency: string;
  domain: string;
  amazonTag: string;
  budgetTiers: readonly number[];
  popularTier: number;
}

export const SITE_CONFIG = {
  name: "DealFlip",
  tagline: "If parents didn’t love it, it’s not here.",
  description:
    "Hand-curated kids’ toys and gifts sorted by exact price and budget tier. Switch between India (₹) and USA ($) anytime.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  affiliateDisclosure:
    "As an Amazon Associate, we earn from qualifying purchases. Prices shown are reference prices; check Amazon for the live price at checkout.",
} as const;

export const MARKETS: Record<CountryCode, MarketConfig> = {
  IN: {
    code: "IN",
    label: "India",
    flag: "🇮🇳",
    currency: "₹",
    domain: "amazon.in",
    amazonTag:
      process.env.NEXT_PUBLIC_AMAZON_TAG_IN ||
      process.env.AMAZON_ASSOCIATES_TAG ||
      "dealflipin-21",
    budgetTiers: [500, 1000, 2000, 5000, 10000],
    popularTier: 1000,
  },
  US: {
    code: "US",
    label: "USA",
    flag: "🇺🇸",
    currency: "$",
    domain: "amazon.com",
    amazonTag:
      process.env.NEXT_PUBLIC_AMAZON_TAG_US ||
      process.env.NEXT_PUBLIC_AMAZON_TAG ||
      "your-tag-20",
    budgetTiers: [10, 25, 50, 100, 150],
    popularTier: 25,
  },
};

export function getMarketConfig(country?: string | null): MarketConfig {
  if (country === "US") return MARKETS.US;
  return MARKETS.IN;
}

export function formatPrice(amount: number, country: CountryCode): string {
  const m = MARKETS[country];
  const locale = country === "IN" ? "en-IN" : "en-US";
  return `${m.currency}${amount.toLocaleString(locale)}`;
}

export const AGE_GROUPS = [
  { slug: "toddler", label: "Toddlers (1–3 yrs)", shortLabel: "1–3 yrs" },
  { slug: "preschool", label: "Preschool (3–5 yrs)", shortLabel: "3–5 yrs" },
  { slug: "kids-5-7", label: "Kids (5–7 yrs)", shortLabel: "5–7 yrs" },
  { slug: "tweens-8-12", label: "Tweens (8–12 yrs)", shortLabel: "8–12 yrs" },
] as const;

export const OCCASIONS = [
  { slug: "birthday", label: "Birthday Gifts" },
  { slug: "christmas", label: "Holiday & Christmas" },
  { slug: "travel", label: "Road Trip & Travel" },
  { slug: "rainy-day", label: "Rainy Day & Screen-Free" },
] as const;

export const CATEGORIES = [
  { slug: "stem-building", label: "STEM & Building" },
  { slug: "board-games", label: "Board Games & Puzzles" },
  { slug: "arts-crafts", label: "Arts & Crafts" },
  { slug: "outdoor-active", label: "Outdoor & Active" },
  { slug: "pretend-play", label: "Pretend Play" },
] as const;

/**
 * Builds an outbound Amazon affiliate URL for the selected country.
 * Uses direct `/dp/ASIN` when a verified country ASIN is set; otherwise uses
 * an Amazon search URL filtered to the exact budget ceiling so it never 404s.
 */
export function buildAmazonUrl(opts: {
  country: CountryCode;
  asin?: string;
  productName: string;
  maxPrice?: number;
}): string {
  const market = MARKETS[opts.country];
  const tag = encodeURIComponent(market.amazonTag);

  if (opts.asin && opts.asin.trim().length > 0) {
    return `https://www.${market.domain}/dp/${encodeURIComponent(opts.asin.trim())}?tag=${tag}`;
  }

  const q = encodeURIComponent(opts.productName);
  const priceCap = opts.maxPrice ? `&rh=p_36%3A-${Math.round(opts.maxPrice * 100)}` : "";
  return `https://www.${market.domain}/s?k=${q}${priceCap}&tag=${tag}`;
}
