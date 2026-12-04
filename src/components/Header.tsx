import Link from "next/link";
import { BUDGET_TIERS, SITE_CONFIG } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-sm font-bold text-white">
            TU
          </span>
          <span className="text-lg font-bold tracking-tight text-stone-900">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium text-stone-600 md:flex">
          {BUDGET_TIERS.map((tier) => (
            <Link
              key={tier}
              href={`/under/${tier}`}
              className="transition-colors hover:text-stone-900"
            >
              Under ${tier}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/feed.xml"
            className="rounded-md px-2.5 py-1.5 text-xs font-medium text-stone-500 hover:bg-stone-100 hover:text-stone-900"
          >
            RSS
          </Link>
          <Link
            href="/admin"
            className="rounded-md border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
          >
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
}
