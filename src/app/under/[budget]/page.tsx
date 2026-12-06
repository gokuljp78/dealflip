import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { AGE_GROUPS, CATEGORIES, OCCASIONS } from "@/config/site";
import { getLiveOrCatalogProducts } from "@/lib/live-catalog";
import { getServerMarket } from "@/lib/country";
import { ProductCard } from "@/components/ProductCard";

export const instant = false;

interface Props {
  params: Promise<{ budget: string }>;
  searchParams: Promise<{ age?: string; category?: string; occasion?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { budget } = await params;
  if (!/^\d+$/.test(budget)) return { title: "Not Found" };
  const market = await getServerMarket();
  const tier = Number(budget);
  const locale = market.code === "IN" ? "en-IN" : "en-US";
  return {
    title: `Best Deals Under ${market.currency}${tier.toLocaleString(locale)} (${market.label})`,
    description: `Currently available picks under ${market.currency}${tier.toLocaleString(locale)} in ${market.label}.`,
  };
}

export default async function BudgetPage({ params, searchParams }: Props) {
  const { budget } = await params;
  if (!/^\d+$/.test(budget)) {
    notFound();
  }

  const { age, category, occasion } = await searchParams;
  const market = await getServerMarket();
  const tier = Number(budget);

  if (!market.budgetTiers.includes(tier)) {
    redirect(`/under/${market.popularTier}`);
  }

  const locale = market.code === "IN" ? "en-IN" : "en-US";
  const { products, source } = await getLiveOrCatalogProducts({
    country: market.code,
    budget: tier,
    age,
    category,
    occasion,
  });

  return (
    <div className="space-y-8">
      <div className="border-b border-stone-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500">
          <Link href="/" className="hover:text-stone-900">
            Home
          </Link>
          <span>/</span>
          <span className="text-stone-900">
            {market.flag} Under {market.currency}
            {tier.toLocaleString(locale)}
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
          Best Picks Under {market.currency}
          {tier.toLocaleString(locale)}
        </h1>
        <p className="mt-2 max-w-2xl text-stone-600">
          Showing {products.length} currently available items in {market.label}{" "}
          priced at or under {market.currency}
          {tier.toLocaleString(locale)}.{" "}
          <span className="ml-1 inline-block rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">
            {source === "live" ? "● Live Amazon API" : "Hand-Picked Bestsellers"}
          </span>
        </p>

        {/* Budget switcher */}
        <div className="mt-5 flex flex-wrap gap-2">
          {market.budgetTiers.map((b) => (
            <Link
              key={b}
              href={`/under/${b}`}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                b === tier
                  ? "bg-stone-900 text-white"
                  : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
              }`}
            >
              Under {market.currency}
              {b.toLocaleString(locale)}
            </Link>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-stone-500">Age:</span>
        <Link
          href={`/under/${tier}`}
          className={`rounded-md px-2.5 py-1 ${
            !age
              ? "bg-amber-100 font-semibold text-amber-900"
              : "bg-stone-100 text-stone-700 hover:bg-stone-200"
          }`}
        >
          All
        </Link>
        {AGE_GROUPS.map((a) => (
          <Link
            key={a.slug}
            href={`/under/${tier}?age=${a.slug}`}
            className={`rounded-md px-2.5 py-1 ${
              age === a.slug
                ? "bg-amber-100 font-semibold text-amber-900"
                : "bg-stone-100 text-stone-700 hover:bg-stone-200"
            }`}
          >
            {a.shortLabel}
          </Link>
        ))}

        <span className="ml-3 font-semibold text-stone-500">Occasion:</span>
        {OCCASIONS.map((o) => (
          <Link
            key={o.slug}
            href={`/under/${tier}?occasion=${o.slug}`}
            className={`rounded-md px-2.5 py-1 ${
              occasion === o.slug
                ? "bg-amber-100 font-semibold text-amber-900"
                : "bg-stone-100 text-stone-700 hover:bg-stone-200"
            }`}
          >
            {o.label}
          </Link>
        ))}

        <span className="ml-3 font-semibold text-stone-500">Category:</span>
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={`/under/${tier}?category=${c.slug}`}
            className={`rounded-md px-2.5 py-1 ${
              category === c.slug
                ? "bg-amber-100 font-semibold text-amber-900"
                : "bg-stone-100 text-stone-700 hover:bg-stone-200"
            }`}
          >
            {c.label}
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
          <p className="text-stone-600">
            No items matched those exact filters under {market.currency}
            {tier.toLocaleString(locale)}.
          </p>
          <Link
            href={`/under/${tier}`}
            className="mt-3 inline-block text-sm font-semibold text-amber-700 hover:underline"
          >
            Clear filters →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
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
