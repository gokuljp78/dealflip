import Link from "next/link";
import { BUDGET_TIERS, SITE_CONFIG } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-base font-bold text-stone-900">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-2 text-sm text-stone-600">{SITE_CONFIG.tagline}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Shop by Budget
            </p>
            <ul className="mt-3 space-y-2 text-sm text-stone-600">
              {BUDGET_TIERS.map((tier) => (
                <li key={tier}>
                  <Link
                    href={`/under/${tier}`}
                    className="hover:text-stone-900 hover:underline"
                  >
                    Best Toys Under ${tier}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Site
            </p>
            <ul className="mt-3 space-y-2 text-sm text-stone-600">
              <li>
                <Link href="/feed.xml" className="hover:text-stone-900 hover:underline">
                  RSS Feed (/feed.xml)
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-stone-900 hover:underline">
                  Sitemap
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-stone-900 hover:underline">
                  Curator Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-200 pt-6 text-xs text-stone-500">
          <p>{SITE_CONFIG.affiliateDisclosure}</p>
        </div>
      </div>
    </footer>
  );
}
