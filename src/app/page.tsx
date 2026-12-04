import Link from "next/link";
import {
  AGE_GROUPS,
  BUDGET_TIERS,
  CATEGORIES,
  SITE_CONFIG,
} from "@/config/site";
import { getAllProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const products = getAllProducts(false);

  return (
    <div className="space-y-14">
      {/* Hero */}
      <section className="rounded-3xl border border-amber-200/80 bg-gradient-to-br from-amber-50 via-white to-stone-50 p-8 sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
          Hand-Curated Toy &amp; Gift Guide
        </p>
        <h1 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
          {SITE_CONFIG.tagline}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
          {SITE_CONFIG.description}
        </p>

        {/* Budget Tier Pills */}
        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            Pick your budget
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            {BUDGET_TIERS.map((tier) => (
              <Link
                key={tier}
                href={`/under/${tier}`}
                className="rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-amber-600"
              >
                Toys Under ${tier}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Age & Category */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
            Browse by Age
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {AGE_GROUPS.map((age) => (
              <Link
                key={age.slug}
                href={`/under/50?age=${age.slug}`}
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
                href={`/under/50?category=${cat.slug}`}
                className="rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2 text-sm font-medium text-stone-700 hover:border-amber-300 hover:bg-amber-50"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Catalog */}
      <section>
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-stone-900">
            Parent-Vetted Picks ({products.length})
          </h2>
          <Link
            href="/under/25"
            className="text-sm font-semibold text-amber-700 hover:underline"
          >
            Most popular: Under $25 →
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
