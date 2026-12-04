import { NextRequest, NextResponse } from "next/server";
import { getAllProducts, saveProducts, type ToyProduct } from "@/lib/catalog";

function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.ADMIN_PASSWORD || "changeme-admin-123";
  const provided = req.headers.get("x-admin-password") || "";
  return provided === expected;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ products: getAllProducts(true) });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const products = getAllProducts(true);

  if (body.action === "toggle" && body.id) {
    const updated = products.map((p) =>
      p.id === body.id ? { ...p, published: !p.published } : p
    );
    saveProducts(updated);
    return NextResponse.json({ products: updated });
  }

  if (body.action === "delete" && body.id) {
    const updated = products.filter((p) => p.id !== body.id);
    saveProducts(updated);
    return NextResponse.json({ products: updated });
  }

  const name = String(body.name || "").trim();
  if (!name) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const priceIn = Number(body.priceIn || 0);
  const priceUs = Number(body.priceUs || 0);
  if (priceIn <= 0 && priceUs <= 0) {
    return NextResponse.json(
      { error: "Provide at least one country price (India ₹ or USA $)" },
      { status: 400 }
    );
  }

  const slug =
    String(body.slug || "").trim() ||
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const newProduct: ToyProduct = {
    id: `${slug}-${Date.now()}`,
    slug,
    name,
    ageGroups: Array.isArray(body.ageGroups) ? body.ageGroups : ["kids-5-7"],
    occasions: Array.isArray(body.occasions) ? body.occasions : ["birthday"],
    category: String(body.category || "stem-building"),
    shortPitch: String(body.shortPitch || "").trim(),
    whyParentsLoveIt: String(body.whyParentsLoveIt || "").trim(),
    imageUrl: body.imageUrl ? String(body.imageUrl).trim() : undefined,
    badge: body.badge ? String(body.badge).trim() : undefined,
    published: true,
    createdAt: new Date().toISOString(),
    markets: {
      ...(priceIn > 0
        ? {
            IN: {
              available: true,
              price: priceIn,
              asin: body.asinIn ? String(body.asinIn).trim().toUpperCase() : undefined,
            },
          }
        : {}),
      ...(priceUs > 0
        ? {
            US: {
              available: true,
              price: priceUs,
              asin: body.asinUs ? String(body.asinUs).trim().toUpperCase() : undefined,
            },
          }
        : {}),
    },
  };

  const updated = [newProduct, ...products];
  saveProducts(updated);
  return NextResponse.json({ product: newProduct, products: updated });
}
