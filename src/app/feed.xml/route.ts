import { formatPrice, SITE_CONFIG } from "@/config/site";
import { getAllProducts } from "@/lib/catalog";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const products = getAllProducts(false);

  const itemsXml = products
    .map((p) => {
      const inPrice = p.markets.IN?.available
        ? formatPrice(p.markets.IN.price, "IN")
        : null;
      const usPrice = p.markets.US?.available
        ? formatPrice(p.markets.US.price, "US")
        : null;
      const priceLabel = [inPrice, usPrice].filter(Boolean).join(" / ");
      const title = priceLabel ? `${p.name} (${priceLabel})` : p.name;

      return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${base}/toys/${escapeXml(p.slug)}</link>
      <guid isPermaLink="true">${base}/toys/${escapeXml(p.slug)}</guid>
      <pubDate>${new Date(p.createdAt).toUTCString()}</pubDate>
      <description>${escapeXml(`${p.shortPitch} Why parents love it: ${p.whyParentsLoveIt}`)}</description>
    </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_CONFIG.name)}</title>
    <link>${base}</link>
    <description>${escapeXml(SITE_CONFIG.description)}</description>
    <language>en-us</language>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
