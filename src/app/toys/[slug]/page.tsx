import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AGE_GROUPS,
  buildAmazonUrl,
  CATEGORIES,
  formatPrice,
  OCCASIONS,
} from "@/config/site";
import { filterProducts, getProductBySlug } from "@/lib/catalog";
import { getServerMarket } from "@/lib/country";
import { getLiveOrCatalogProducts } from "@/lib/live-catalog";
import { ProductCard } from "@/components/ProductCard";

export const instant = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  const market = await getServerMarket();
  const listing = product.markets[market.code];
  const priceLabel = listing
    ? ` — ${formatPrice(listing.price, market.code)}`
    : "";
  return {
    title: `${product.name}${priceLabel}`,
    description: product.shortPitch,
  };
}

export default async function ToyDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const market = await getServerMarket();
  const listing = product.markets[market.code];
  const matchingTier = listing
    ? market.budgetTiers.find((t) => listing.price <= t) ??
      market.budgetTiers[market.budgetTiers.length - 1]
    : market.popularTier;

  const categoryLabel =
    CATEGORIES.find((c) => c.slug === product.category)?.label ||
    product.category;
  const imgSrc =
    product.imageUrl || `/api/toy-image/${product.slug}?country=${market.code}`;
  const locale = market.code === "IN" ? "en-IN" : "en-US";

  // Build selectable items list on DealFlip before sending user to Amazon
  const availableVariants =
    product.variants?.filter((v) => v.markets[market.code]?.available) || [];

  // If PA-API live keys are connected, fetch live variations for this product name
  const liveQuery = await getLiveOrCatalogProducts({
    country: market.code,
    q: product.name.replace(/Collection/i, "").trim(),
    budget: matchingTier,
  });

  const relatedItems = filterProducts({
    country: market.code,
    category: product.category,
    budget: matchingTier,
  })
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  const amazonHref = buildAmazonUrl({
    country: market.code,
    asin: listing?.asin,
    productName: product.name,
    maxPrice: matchingTier,
  });

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500">
        <Link href="/" className="hover:text-stone-900">
          Home
        </Link>
        <span>/</span>
        <Link href={`/under/${matchingTier}`} className="hover:text-stone-900">
          Under {market.currency}
          {matchingTier.toLocaleString(locale)}
        </Link>
        <span>/</span>
        <span className="text-stone-900">{product.name}</span>
      </div>

      {/* Main Product Overview */}
      <article className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs">
        <div className="bg-white border-b border-stone-100 p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc}
            alt={product.name}
            className="mx-auto aspect-[16/9] max-h-80 w-full object-contain"
          />
        </div>
        <div className="p-8">
          <div className="flex flex-wrap items-center gap-2">
            {listing?.available && (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                {availableVariants.length > 1 ? "From " : ""}
                {formatPrice(listing.price, market.code)} (Under {market.currency}
                {matchingTier.toLocaleString(locale)})
              </span>
            )}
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
                {product.ageGroups.map((ageSlug) => {
                  const label =
                    AGE_GROUPS.find((a) => a.slug === ageSlug)?.label || ageSlug;
                  return (
                    <Link
                      key={ageSlug}
                      href={`/under/${matchingTier}?age=${ageSlug}`}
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
                {product.occasions.map((occSlug) => {
                  const label =
                    OCCASIONS.find((o) => o.slug === occSlug)?.label || occSlug;
                  return (
                    <Link
                      key={occSlug}
                      href={`/under/${matchingTier}?occasion=${occSlug}`}
                      className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-200"
                    >
                      {label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Select Specific Item on DealFlip before going to Amazon */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-bold text-stone-900">
            Select an Item to Buy on {market.domain}
          </h2>
          <span className="text-xs font-medium text-stone-500">
            {market.flag} {market.label} ({market.currency})
          </span>
        </div>

        <div className="divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white">
          {liveQuery.source === "live" && liveQuery.products.length > 0 ? (
            liveQuery.products.map((item) => {
              const itemListing = item.markets[market.code];
              if (!itemListing) return null;
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-bold text-stone-900">{item.name}</p>
                    <p className="mt-1 text-xs text-stone-600">
                      {item.shortPitch}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-base font-extrabold text-stone-900">
                      {formatPrice(itemListing.price, market.code)}
                    </span>
                    <a
                      href={buildAmazonUrl({
                        country: market.code,
                        asin: itemListing.asin,
                        productName: item.name,
                        maxPrice: matchingTier,
                      })}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="rounded-full bg-[#FFD814] px-5 py-2.5 text-xs font-semibold text-stone-900 transition hover:bg-[#F7CA00]"
                    >
                      Buy on {market.domain} →
                    </a>
                  </div>
                </div>
              );
            })
          ) : availableVariants.length > 0 ? (
            availableVariants.map((variant) => {
              const vListing = variant.markets[market.code]!;
              return (
                <div
                  key={variant.name}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-bold text-stone-900">{variant.name}</p>
                    {variant.note && (
                      <p className="mt-1 text-xs text-stone-600">
                        {variant.note}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-base font-extrabold text-stone-900">
                      {formatPrice(vListing.price, market.code)}
                    </span>
                    <a
                      href={buildAmazonUrl({
                        country: market.code,
                        asin: vListing.asin,
                        productName: variant.name,
                        maxPrice: matchingTier,
                      })}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="rounded-full bg-[#FFD814] px-5 py-2.5 text-xs font-semibold text-stone-900 transition hover:bg-[#F7CA00]"
                    >
                      Buy on {market.domain} →
                    </a>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-bold text-stone-900">{product.name}</p>
                <p className="mt-1 text-xs text-stone-600">
                  {product.shortPitch}
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                {listing?.available && (
                  <span className="text-base font-extrabold text-stone-900">
                    {formatPrice(listing.price, market.code)}
                  </span>
                )}
                <a
                  href={amazonHref}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-amber-600"
                >
                  Buy on {market.domain} →
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related picks in the same category */}
      {relatedItems.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-stone-900">
            More {categoryLabel} Under {market.currency}
            {matchingTier.toLocaleString(locale)}
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {relatedItems.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                country={market.code}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
