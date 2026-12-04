import { NextRequest } from "next/server";
import { formatPrice, getMarketConfig } from "@/config/site";
import { getProductBySlug } from "@/lib/catalog";

const CATEGORY_STYLES: Record<
  string,
  { bg1: string; bg2: string; accent: string; emoji: string; label: string }
> = {
  "stem-building": {
    bg1: "#FEF3C7",
    bg2: "#FDE68A",
    accent: "#B45309",
    emoji: "🧱",
    label: "STEM & Building",
  },
  "board-games": {
    bg1: "#DBEAFE",
    bg2: "#BFDBFE",
    accent: "#1D4ED8",
    emoji: "🎲",
    label: "Board Games",
  },
  "arts-crafts": {
    bg1: "#FCE7F3",
    bg2: "#FBCFE8",
    accent: "#BE185D",
    emoji: "🎨",
    label: "Arts & Crafts",
  },
  "outdoor-active": {
    bg1: "#D1FAE5",
    bg2: "#A7F3D0",
    accent: "#047857",
    emoji: "🚀",
    label: "Outdoor & Active",
  },
  "pretend-play": {
    bg1: "#EDE9FE",
    bg2: "#DDD6FE",
    accent: "#6D28D9",
    emoji: "🧸",
    label: "Pretend Play",
  },
};

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const countryParam = req.nextUrl.searchParams.get("country");
  const market = getMarketConfig(countryParam);
  const product = getProductBySlug(slug);

  const style =
    (product && CATEGORY_STYLES[product.category]) ||
    CATEGORY_STYLES["stem-building"];

  const title = product ? product.name : "Curated Deal";
  const listing = product?.markets?.[market.code];
  const priceText = listing?.available
    ? formatPrice(listing.price, market.code)
    : "DealFlip Pick";

  const truncatedTitle =
    title.length > 26 ? `${title.slice(0, 24).trim()}…` : title;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${style.bg1}" />
      <stop offset="100%" stop-color="${style.bg2}" />
    </linearGradient>
  </defs>
  <rect width="400" height="400" rx="16" fill="url(#bg)" />
  <circle cx="330" cy="70" r="65" fill="#ffffff" fill-opacity="0.35" />
  <circle cx="70" cy="340" r="80" fill="#ffffff" fill-opacity="0.25" />
  <rect x="20" y="20" width="110" height="32" rx="16" fill="#1C1917" />
  <text x="75" y="41" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#FFFFFF" text-anchor="middle">${escapeXml(priceText)}</text>
  <text x="200" y="200" font-family="system-ui, -apple-system, sans-serif" font-size="92" text-anchor="middle">${style.emoji}</text>
  <text x="200" y="275" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1C1917" text-anchor="middle">${escapeXml(truncatedTitle)}</text>
  <text x="200" y="305" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="${style.accent}" text-anchor="middle">${escapeXml(style.label)}</text>
</svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
