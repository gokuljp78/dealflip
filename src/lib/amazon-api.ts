import crypto from "node:crypto";
import { MARKETS, type CountryCode } from "@/config/site";

export interface LiveAmazonProduct {
  asin: string;
  title: string;
  price: number;
  displayPrice: string;
  imageUrl?: string;
  detailPageUrl: string;
}

const PAAPI_ENDPOINTS: Record<
  CountryCode,
  { host: string; region: string; marketplace: string }
> = {
  IN: {
    host: "webservices.amazon.in",
    region: "eu-west-1",
    marketplace: "www.amazon.in",
  },
  US: {
    host: "webservices.amazon.com",
    region: "us-east-1",
    marketplace: "www.amazon.com",
  },
};

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return crypto.createHmac("sha256", key).update(data, "utf8").digest();
}

function sha256Hex(data: string): string {
  return crypto.createHash("sha256").update(data, "utf8").digest("hex");
}

export function isAmazonLiveConfigured(): boolean {
  return Boolean(
    process.env.AMAZON_PAAPI_ACCESS_KEY && process.env.AMAZON_PAAPI_SECRET_KEY
  );
}

/**
 * Fetches real-time available toys & exact live prices from Amazon PA-API 5.0.
 */
export async function searchAmazonLiveProducts(opts: {
  country: CountryCode;
  keywords?: string;
  maxPrice?: number;
  itemCount?: number;
}): Promise<LiveAmazonProduct[]> {
  const accessKey = process.env.AMAZON_PAAPI_ACCESS_KEY;
  const secretKey = process.env.AMAZON_PAAPI_SECRET_KEY;
  if (!accessKey || !secretKey) {
    return [];
  }

  const endpoint = PAAPI_ENDPOINTS[opts.country];
  const market = MARKETS[opts.country];
  const path = "/paapi5/searchitems";
  const target = "com.amazon.paapi5.v1.ProductAdvertisingAPIv1.SearchItems";
  const service = "ProductAdvertisingAPI";

  const payloadObj: Record<string, unknown> = {
    Keywords: opts.keywords || "kids toys",
    SearchIndex: "Toys",
    Availability: "Available",
    ItemCount: Math.min(opts.itemCount || 10, 10),
    PartnerTag: market.amazonTag,
    PartnerType: "Associates",
    Marketplace: endpoint.marketplace,
    Resources: [
      "Images.Primary.Large",
      "ItemInfo.Title",
      "Offers.Listings.Price",
      "Offers.Listings.Availability.Type",
    ],
  };

  if (opts.maxPrice && opts.maxPrice > 0) {
    payloadObj.MaxPrice = Math.round(opts.maxPrice * 100);
  }

  const payload = JSON.stringify(payloadObj);
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);

  const canonicalHeaders =
    `content-encoding:amz-1.0\n` +
    `content-type:application/json; charset=utf-8\n` +
    `host:${endpoint.host}\n` +
    `x-amz-date:${amzDate}\n` +
    `x-amz-target:${target}\n`;

  const signedHeaders =
    "content-encoding;content-type;host;x-amz-date;x-amz-target";

  const canonicalRequest = [
    "POST",
    path,
    "",
    canonicalHeaders,
    signedHeaders,
    sha256Hex(payload),
  ].join("\n");

  const credentialScope = `${dateStamp}/${endpoint.region}/${service}/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = hmacSha256(`AWS4${secretKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, endpoint.region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, "aws4_request");
  const signature = hmacSha256(kSigning, stringToSign).toString("hex");

  const authorization =
    `AWS4-HMAC-SHA256 Credential=${accessKey}/${credentialScope}, ` +
    `SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const res = await fetch(`https://${endpoint.host}${path}`, {
    method: "POST",
    headers: {
      "Content-Encoding": "amz-1.0",
      "Content-Type": "application/json; charset=utf-8",
      Host: endpoint.host,
      "X-Amz-Date": amzDate,
      "X-Amz-Target": target,
      Authorization: authorization,
    },
    body: payload,
    cache: "no-store",
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error("Amazon PA-API error:", res.status, errText);
    return [];
  }

  const data = await res.json();
  const items = (data?.SearchResult?.Items || []) as Array<{
    ASIN?: string;
    DetailPageURL?: string;
    Images?: { Primary?: { Large?: { URL?: string } } };
    ItemInfo?: { Title?: { DisplayValue?: string } };
    Offers?: {
      Listings?: Array<{
        Price?: { Amount?: number; DisplayAmount?: string };
      }>;
    };
  }>;

  return items
    .map((item): LiveAmazonProduct | null => {
      const listing = item.Offers?.Listings?.[0];
      const amount = listing?.Price?.Amount;
      if (!item.ASIN || !item.ItemInfo?.Title?.DisplayValue || !amount) {
        return null;
      }
      return {
        asin: item.ASIN,
        title: item.ItemInfo.Title.DisplayValue,
        price: amount,
        displayPrice:
          listing.Price?.DisplayAmount || `${market.currency}${amount}`,
        imageUrl: item.Images?.Primary?.Large?.URL,
        detailPageUrl:
          item.DetailPageURL ||
          `https://${endpoint.marketplace}/dp/${item.ASIN}?tag=${encodeURIComponent(market.amazonTag)}`,
      };
    })
    .filter((x): x is LiveAmazonProduct => x !== null);
}
