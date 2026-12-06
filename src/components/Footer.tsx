import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { getServerMarket } from "@/lib/country";
import { DealFlipLogo } from "@/components/Logo";

export async function Footer() {
  const market = await getServerMarket();

  return (
    <footer className="mt-20 border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <DealFlipLogo size="sm" />
              <span className="text-xs font-medium text-stone-500">
                ({market.flag} {market.label})
              </span>
            </div>
            <p className="mt-2 text-sm text-stone-600">{SITE_CONFIG.tagline}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Shop by Budget ({market.currency})
            </p>
            <ul className="mt-3 space-y-2 text-sm text-stone-600">
              {market.budgetTiers.map((tier) => (
                <li key={tier}>
                  <Link
                    href={`/under/${tier}`}
                    className="hover:text-stone-900 hover:underline"
                  >
                    Best Deals Under {market.currency}
                    {tier.toLocaleString(market.code === "IN" ? "en-IN" : "en-US")}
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
                <Link href="/search" className="hover:text-stone-900 hover:underline">
                  Search Deals
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-stone-900 hover:underline">
                  Sitemap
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
