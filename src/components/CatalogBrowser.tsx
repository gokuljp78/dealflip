"use client";

import { useState } from "react";
import { CATEGORIES, MARKETS, type CountryCode } from "@/config/site";
import type { ToyProduct } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export function CatalogBrowser({
  products,
  country,
}: {
  products: ToyProduct[];
  country: CountryCode;
}) {
  const market = MARKETS[country];
  const locale = country === "IN" ? "en-IN" : "en-US";

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedBudget, setSelectedBudget] = useState<number | null>(null);

  const filtered = products.filter((p) => {
    const listing = p.markets[country];
    if (!listing?.available) return false;
    if (selectedCategory !== "all" && p.category !== selectedCategory) {
      return false;
    }
    if (selectedBudget !== null && listing.price > selectedBudget) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Category + Price Range Filter Controls */}
      <div className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold uppercase tracking-wider text-stone-500">
            Category:
          </span>
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedCategory === "all"
                ? "bg-stone-900 text-white"
                : "bg-stone-100 text-stone-700 hover:bg-stone-200"
            }`}
          >
            All Bestsellers ({products.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = products.filter(
              (p) =>
                p.category === cat.slug && p.markets[country]?.available
            ).length;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat.slug
                    ? "bg-stone-900 text-white"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3">
          <span className="mr-1 text-xs font-bold uppercase tracking-wider text-stone-500">
            Price Range:
          </span>
          <button
            type="button"
            onClick={() => setSelectedBudget(null)}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              selectedBudget === null
                ? "bg-amber-500 text-white"
                : "bg-amber-50 text-amber-900 hover:bg-amber-100"
            }`}
          >
            Any Price
          </button>
          {market.budgetTiers.map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setSelectedBudget(tier)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                selectedBudget === tier
                  ? "bg-amber-500 text-white"
                  : "bg-amber-50 text-amber-900 hover:bg-amber-100"
              }`}
            >
              Under {market.currency}
              {tier.toLocaleString(locale)}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-semibold text-stone-700">
          Showing <span className="text-stone-900">{filtered.length}</span>{" "}
          hand-picked Amazon bestsellers
          {selectedCategory !== "all"
            ? ` in ${
                CATEGORIES.find((c) => c.slug === selectedCategory)?.label
              }`
            : ""}
          {selectedBudget !== null
            ? ` under ${market.currency}${selectedBudget.toLocaleString(locale)}`
            : ""}
        </p>
        {(selectedCategory !== "all" || selectedBudget !== null) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSelectedBudget(null);
            }}
            className="text-xs font-semibold text-amber-700 hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* 5-Column Toy Photo & Hand-Picked Card Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
          <p className="text-sm text-stone-600">
            No hand-picked items match that category &amp; price filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              country={country}
            />
          ))}
        </div>
      )}
    </div>
  );
}
