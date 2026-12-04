import Link from "next/link";
import { buildAmazonUrl } from "@/config/site";
import type { ToyProduct } from "@/lib/catalog";

export function ProductCard({ product }: { product: ToyProduct }) {
  const imgSrc = product.imageUrl || `/api/toy-image/${product.slug}`;

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs transition hover:border-amber-300 hover:shadow-md">
      <div>
        <Link href={`/toys/${product.slug}`} className="block overflow-hidden bg-stone-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc}
            alt={product.name}
            className="aspect-[16/10] w-full object-cover transition duration-300 hover:scale-[1.02]"
            loading="lazy"
          />
        </Link>

        <div className="p-5 pb-0">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
              Under ${product.budgetTier}
            </span>
            {product.badge && (
              <span className="text-xs font-medium text-stone-500">
                {product.badge}
              </span>
            )}
          </div>

          <h3 className="mt-3 text-lg font-bold leading-snug text-stone-900">
            <Link href={`/toys/${product.slug}`} className="hover:text-amber-700">
              {product.name}
            </Link>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            {product.shortPitch}
          </p>

          <p className="mt-3 rounded-lg bg-stone-50 p-2.5 text-xs text-stone-700">
            <span className="font-semibold text-stone-900">Why parents love it: </span>
            {product.whyParentsLoveIt}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 p-5 pt-2">
        <a
          href={buildAmazonUrl(product.asin)}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="flex-1 rounded-xl bg-stone-900 px-4 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-amber-600"
        >
          See Price on Amazon →
        </a>
        <Link
          href={`/toys/${product.slug}`}
          className="rounded-xl border border-stone-200 px-3 py-2.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
        >
          Details
        </Link>
      </div>
    </article>
  );
}
