import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AGE_GROUPS,
  buildAmazonUrl,
  CATEGORIES,
  OCCASIONS,
} from "@/config/site";
import { getProductBySlug } from "@/lib/catalog";

export const instant = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Toy Not Found" };
  return {
    title: `${product.name} (Under $${product.budgetTier})`,
    description: product.shortPitch,
  };
}

export default async function ToyDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const categoryLabel =
    CATEGORIES.find((c) => c.slug === product.category)?.label ||
    product.category;
  const imgSrc = product.imageUrl || `/api/toy-image/${product.slug}`;

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500">
        <Link href="/" className="hover:text-stone-900">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/under/${product.budgetTier}`}
          className="hover:text-stone-900"
        >
          Under ${product.budgetTier}
        </Link>
        <span>/</span>
        <span className="text-stone-900">{product.name}</span>
      </div>

      <article className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs">
        <div className="bg-stone-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc}
            alt={product.name}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
        <div className="p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
            Under ${product.budgetTier}
          </span>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
            {categoryLabel}
          </span>
          {product.badge && (
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              {product.badge}
            </span>
          )}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900">
          {product.name}
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-stone-700">
          {product.shortPitch}
        </p>

        <div className="mt-6 rounded-2xl border border-amber-200/70 bg-amber-50/60 p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber-900">
            Why parents love it
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-800">
            {product.whyParentsLoveIt}
          </p>
        </div>

        <div className="mt-6 grid gap-4 border-t border-stone-100 pt-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Best for Ages
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {product.ageGroups.map((slug) => {
                const label =
                  AGE_GROUPS.find((a) => a.slug === slug)?.label || slug;
                return (
                  <Link
                    key={slug}
                    href={`/under/${product.budgetTier}?age=${slug}`}
                    className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-200"
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Great Occasions
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {product.occasions.map((slug) => {
                const label =
                  OCCASIONS.find((o) => o.slug === slug)?.label || slug;
                return (
                  <Link
                    key={slug}
                    href={`/under/${product.budgetTier}?occasion=${slug}`}
                    className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-200"
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={buildAmazonUrl(product.asin)}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-amber-600"
          >
            See Today&apos;s Price on Amazon →
          </a>
          <Link
            href={`/under/${product.budgetTier}`}
            className="inline-flex items-center justify-center rounded-xl border border-stone-200 px-5 py-3.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
          >
            More Under ${product.budgetTier}
          </Link>
        </div>
        </div>
      </article>
    </div>
  );
}
