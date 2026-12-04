import Link from "next/link";
import { AGE_GROUPS, formatPrice, MARKETS, type CountryCode } from "@/config/site";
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

  const ageLabel =
    AGE_GROUPS.find((a) => a.slug === product.ageGroups[0])?.shortLabel ||
    "All ages";

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-stone-200 bg-white transition hover:border-stone-300 hover:shadow-md">
      <div>
        <Link
          href={`/toys/${product.slug}`}
          className="relative block bg-stone-50 p-2"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc}
            alt={product.name}
            className="aspect-square w-full rounded-lg object-cover transition duration-300 hover:scale-[1.02]"
            loading="lazy"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 rounded bg-stone-900/85 px-2 py-0.5 text-[10px] font-semibold text-white">
              {product.badge}
            </span>
          )}
        </Link>

        <div className="px-3.5 pt-2.5">
          <p className="text-[11px] font-semibold text-stone-500">
            {product.brand || "DealFlip Curated"}
          </p>

          <h3 className="mt-0.5 line-clamp-2 text-sm font-medium leading-snug text-stone-900">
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
            <span className="text-xl font-bold tracking-tight text-stone-900">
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
              <span className="text-xs font-medium text-stone-700">
                ({discountPct}% off)
              </span>
            )}
          </div>

          {/* Delivery & Age */}
          <p className="mt-1.5 text-[11px] text-stone-600">
            {product.prime !== false && (
              <span className="font-semibold text-sky-700">✓ Prime · </span>
            )}
            Age: {ageLabel}
          </p>
        </div>
      </div>

      <div className="p-3.5 pt-3">
        <Link
          href={`/toys/${product.slug}`}
          className="block w-full rounded-full bg-[#FFD814] px-3 py-2 text-center text-xs font-semibold text-stone-900 shadow-2xs transition hover:bg-[#F7CA00]"
        >
          {variantCount && variantCount > 1
            ? `See ${variantCount} Options`
            : `View on ${MARKETS[country].label}`}
        </Link>
      </div>
    </article>
  );
}
