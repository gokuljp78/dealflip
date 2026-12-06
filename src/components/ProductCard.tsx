import Link from "next/link";
import {
  AGE_GROUPS,
  CATEGORIES,
  formatPrice,
  MARKETS,
  type CountryCode,
} from "@/config/site";
import type { ToyProduct } from "@/lib/catalog";

export function ProductCard({
  product,
  country,
}: {
  product: ToyProduct;
  country: CountryCode;
}) {
  const listing = product.markets[country];
  if (!listing?.available) return null;

  const imgSrc =
    product.imageUrl || `/api/toy-image/${product.slug}?country=${country}`;
  const variantCount = product.variants?.filter(
    (v) => v.markets[country]?.available
  ).length;

  const rating = product.rating ?? 4.6;
  const fullStars = Math.round(rating);
  const mrp = listing.mrp && listing.mrp > listing.price ? listing.mrp : null;
  const discountPct = mrp
    ? Math.round(((mrp - listing.price) / mrp) * 100)
    : null;

  const categoryLabel =
    CATEGORIES.find((c) => c.slug === product.category)?.label ||
    product.category;
  const ageLabel =
    AGE_GROUPS.find((a) => a.slug === product.ageGroups[0])?.shortLabel ||
    "All ages";

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs transition hover:border-amber-300 hover:shadow-md">
      <div>
        <Link
          href={`/toys/${product.slug}`}
          className="relative block border-b border-stone-100 bg-white p-3"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc}
            alt={product.name}
            className="aspect-square w-full rounded-lg object-contain transition duration-300 hover:scale-[1.03]"
            loading="lazy"
          />
          {product.badge && (
            <span className="absolute top-2.5 left-2.5 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
              {product.badge}
            </span>
          )}
        </Link>

        <div className="px-3.5 pt-3">
          <div className="flex items-center justify-between gap-1 text-[11px]">
            <span className="font-semibold text-amber-700">{categoryLabel}</span>
            <span className="truncate text-stone-500">
              {product.brand || "DealFlip Pick"}
            </span>
          </div>

          <h3 className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-bold leading-snug text-stone-900">
            <Link href={`/toys/${product.slug}`} className="hover:text-amber-700">
              {product.name}
            </Link>
          </h3>

          {/* Star rating */}
          <div className="mt-1.5 flex items-center gap-1 text-xs">
            <span className="font-semibold text-stone-700">
              {rating.toFixed(1)}
            </span>
            <span className="text-amber-500" aria-label={`${rating} out of 5 stars`}>
              {"★".repeat(fullStars)}
              {"☆".repeat(Math.max(0, 5 - fullStars))}
            </span>
            {product.reviewCount && (
              <span className="text-sky-700">({product.reviewCount})</span>
            )}
          </div>

          {/* Price + M.R.P. + Discount */}
          <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
            <span className="text-xl font-extrabold tracking-tight text-stone-900">
              {formatPrice(listing.price, country)}
            </span>
            {mrp && (
              <span className="text-xs text-stone-500">
                M.R.P.:{" "}
                <span className="line-through">
                  {formatPrice(mrp, country)}
                </span>
              </span>
            )}
            {discountPct && discountPct > 0 && (
              <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                {discountPct}% off
              </span>
            )}
          </div>

          {/* Hand-picked note */}
          <p className="mt-2.5 line-clamp-2 rounded-lg bg-amber-50/70 p-2 text-[11px] leading-relaxed text-stone-700">
            <span className="font-semibold text-stone-900">Hand-picked: </span>
            {product.whyParentsLoveIt}
          </p>

          {/* Delivery & Age */}
          <p className="mt-2 text-[11px] text-stone-500">
            {product.prime !== false && (
              <span className="font-semibold text-sky-700">✓ Prime · </span>
            )}
            Ages {ageLabel}
          </p>
        </div>
      </div>

      <div className="p-3.5 pt-3">
        <Link
          href={`/toys/${product.slug}`}
          className="block w-full rounded-full bg-[#FFD814] px-3 py-2 text-center text-xs font-bold text-stone-900 shadow-2xs transition hover:bg-[#F7CA00]"
        >
          {variantCount && variantCount > 1
            ? `See ${variantCount} Options →`
            : `View Pick (${MARKETS[country].label}) →`}
        </Link>
      </div>
    </article>
  );
}
