import Link from "next/link";
import { getServerMarket } from "@/lib/country";
import { CountrySwitcher } from "@/components/CountrySwitcher";
import { DealFlipLogo } from "@/components/Logo";

export async function Header() {
  const market = await getServerMarket();

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="shrink-0">
          <DealFlipLogo />
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium text-stone-600 lg:flex">
          {market.budgetTiers.map((tier) => (
            <Link
              key={tier}
              href={`/under/${tier}`}
              className="transition-colors hover:text-stone-900"
            >
              Under {market.currency}
              {tier.toLocaleString(market.code === "IN" ? "en-IN" : "en-US")}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <form action="/search" method="get" className="hidden sm:block">
            <input
              type="search"
              name="q"
              placeholder="Search toys (e.g. UNO)..."
              className="w-40 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs text-stone-800 placeholder:text-stone-400 focus:border-amber-500 focus:bg-white focus:outline-none md:w-48"
            />
          </form>
          <CountrySwitcher current={market.code} />
        </div>
      </div>
    </header>
  );
}
