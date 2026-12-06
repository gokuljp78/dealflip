import Link from "next/link";
import { AGE_GROUPS, CATEGORIES, SITE_CONFIG } from "@/config/site";
import { getLiveOrCatalogProducts } from "@/lib/live-catalog";
import { getServerMarket } from "@/lib/country";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const instant = false;

export default async function HomePage() {
  const market = await getServerMarket();
  const { products, source } = await getLiveOrCatalogProducts({
    country: market.code,
  });
  const locale = market.code === "IN" ? "en-IN" : "en-US";

  return (
    <div className="space-y-10">
      {/* ToysUnder-inspired Hand-Picked Hero */}
      <section className="rounded-3xl border border-amber-200/80 bg-gradient-to-br from-amber-50 via-white to-stone-50 p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-amber-500 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
            Hand-Picked Bestsellers
          </span>
          <span className="text-xs font-semibold text-stone-600">
            {market.flag} {market.label} ({market.currency}) ·{" "}
            {source === "live" ? "Live Amazon API" : "Curated from Amazon.in Bestsellers"}
          </span>
        </div>

        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
          {SITE_CONFIG.tagline}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-600">
          Every toy below is hand-picked from top Amazon bestsellers — organized by
          category and exact price range so you find customer-favorite gifts in seconds.
        </p>

        {/* Direct Price Range Landing Pages (like toysunder.com/10) */}
        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            Shop dedicated price pages
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {market.budgetTiers.map((tier) => (
              <Link
                key={tier}
                href={`/under/${tier}`}
                className="rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-amber-600"
              >
                Under {market.currency}
                {tier.toLocaleString(locale)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Category + Price Range Hand-Picked Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-bold tracking-tight text-stone-900">
            Hand-Picked Toys &amp; Games ({products.length})
          </h2>
          <Link
            href={`/under/${market.popularTier}`}
            className="text-sm font-semibold text-amber-700 hover:underline"
          >
            Most popular: Under {market.currency}
            {market.popularTier.toLocaleString(locale)} →
          </Link>
        </div>

        <CatalogBrowser products={products} country={market.code} />
      </section>

      {/* Quick Age & Category Links */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
            Browse by Age
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {AGE_GROUPS.map((age) => (
              <Link
                key={age.slug}
                href={`/under/${market.popularTier}?age=${age.slug}`}
                className="rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2 text-sm font-medium text-stone-700 hover:border-amber-300 hover:bg-amber-50"
              >
                {age.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
            Browse by Category
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/under/${market.popularTier}?category=${cat.slug}`}
                className="rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2 text-sm font-medium text-stone-700 hover:border-amber-300 hover:bg-amber-50"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
