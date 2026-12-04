import Link from "next/link";
import { getServerMarket } from "@/lib/country";
import { getLiveOrCatalogProducts } from "@/lib/live-catalog";
import { ProductCard } from "@/components/ProductCard";

export const instant = false;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const market = await getServerMarket();

  const { products, source } = await getLiveOrCatalogProducts({
    country: market.code,
    q: query || undefined,
  });

  return (
    <div className="space-y-8">
      <div className="border-b border-stone-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
          <Link href="/" className="hover:text-stone-900">
            Home
          </Link>
          <span>/</span>
          <span className="text-stone-900">Search</span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900">
          {query ? `Results for “${query}”` : "Search All Deals"}
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Showing {products.length} items on DealFlip ({market.flag}{" "}
          {market.label} · {source === "live" ? "Live Amazon API" : "Curated"}).
          Select any item to view options and buy on {market.domain}.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
          <p className="text-stone-600">
            No matching items found for “{query}” in {market.label}.
          </p>
          <Link
            href="/"
            className="mt-3 inline-block text-sm font-semibold text-amber-700 hover:underline"
          >
            Back to all deals →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              country={market.code}
            />
          ))}
        </div>
      )}
    </div>
  );
}
