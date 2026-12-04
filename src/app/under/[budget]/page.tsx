import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AGE_GROUPS,
  BUDGET_TIERS,
  CATEGORIES,
  OCCASIONS,
} from "@/config/site";
import { filterProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export const instant = false;

interface Props {
  params: Promise<{ budget: string }>;
  searchParams: Promise<{ age?: string; category?: string; occasion?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { budget } = await params;
  const tier = Number(budget);
  if (!BUDGET_TIERS.includes(tier as (typeof BUDGET_TIERS)[number])) {
    return { title: "Not Found" };
  }
  return {
    title: `Best Toys Under $${tier}`,
    description: `Hand-curated, parent-vetted kids' toys and gifts under $${tier}.`,
  };
}

export default async function BudgetPage({ params, searchParams }: Props) {
  const { budget } = await params;
  const { age, category, occasion } = await searchParams;
  const tier = Number(budget);

  if (!BUDGET_TIERS.includes(tier as (typeof BUDGET_TIERS)[number])) {
    notFound();
  }

  const products = filterProducts({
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
          <span className="text-stone-900">Under ${tier}</span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
          Best Toys Under ${tier}
        </h1>
        <p className="mt-2 max-w-2xl text-stone-600">
          Every item below is priced at or under ${tier} and vetted for
          durability, replay value, and zero-regret gifting.
        </p>

        {/* Budget switcher */}
        <div className="mt-5 flex flex-wrap gap-2">
          {BUDGET_TIERS.map((b) => (
            <Link
              key={b}
              href={`/under/${b}`}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                b === tier
                  ? "bg-stone-900 text-white"
                  : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
              }`}
            >
              Under ${b}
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
            No toys matched those exact filters under ${tier}.
          </p>
          <Link
            href={`/under/${tier}`}
            className="mt-3 inline-block text-sm font-semibold text-amber-700 hover:underline"
          >
            Clear filters →
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
