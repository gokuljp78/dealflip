/**
 * Central site & affiliate configuration.
 * Connect your domain, Amazon Associates tag, and analytics in `.env.local`
 * or update the defaults here.
 */

export const SITE_CONFIG = {
  name: "Toys Under",
  tagline: "If parents didn’t love it, it’s not here.",
  description:
    "Hand-curated kids’ toys and gifts sorted by budget ($10, $25, $50, $100, $150), age, and occasion. No filler, no paid placements.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  amazonTag:
    process.env.AMAZON_ASSOCIATES_TAG ||
    process.env.NEXT_PUBLIC_AMAZON_TAG ||
    "your-tag-20",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  affiliateDisclosure:
    "As an Amazon Associate, we earn from qualifying purchases. Prices and availability are accurate as of the time of viewing on Amazon.",
} as const;

export const BUDGET_TIERS = [10, 25, 50, 100, 150] as const;
export type BudgetTier = (typeof BUDGET_TIERS)[number];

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
 * Builds an outbound Amazon affiliate URL with the configured Associates tag.
 */
export function buildAmazonUrl(asin: string): string {
  const tag = encodeURIComponent(SITE_CONFIG.amazonTag);
  return `https://www.amazon.com/dp/${encodeURIComponent(asin)}?tag=${tag}`;
}
