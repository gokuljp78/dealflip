import { NextRequest } from "next/server";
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
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  const style =
    (product && CATEGORY_STYLES[product.category]) ||
    CATEGORY_STYLES["stem-building"];

  const title = product ? product.name : "Curated Toy";
  const tier = product ? `Under $${product.budgetTier}` : "Parent Pick";
  const truncatedTitle =
    title.length > 34 ? `${title.slice(0, 32).trim()}…` : title;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${style.bg1}" />
      <stop offset="100%" stop-color="${style.bg2}" />
    </linearGradient>
  </defs>
  <rect width="640" height="400" fill="url(#bg)" />
  <circle cx="540" cy="70" r="90" fill="#ffffff" fill-opacity="0.35" />
  <circle cx="90" cy="340" r="110" fill="#ffffff" fill-opacity="0.25" />
  <rect x="24" y="24" width="130" height="34" rx="17" fill="#1C1917" />
  <text x="89" y="46" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#FFFFFF" text-anchor="middle">${escapeXml(tier)}</text>
  <text x="320" y="195" font-family="system-ui, -apple-system, sans-serif" font-size="96" text-anchor="middle">${style.emoji}</text>
  <text x="320" y="275" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#1C1917" text-anchor="middle">${escapeXml(truncatedTitle)}</text>
  <text x="320" y="308" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600" fill="${style.accent}" text-anchor="middle">${escapeXml(style.label)}</text>
</svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
