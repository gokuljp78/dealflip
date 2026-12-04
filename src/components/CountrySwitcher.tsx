"use client";

import { useRouter } from "next/navigation";
import { MARKETS, type CountryCode } from "@/config/site";

export function CountrySwitcher({ current }: { current: CountryCode }) {
  const router = useRouter();

  function selectCountry(code: CountryCode) {
    document.cookie = `country=${code}; path=/; max-age=31536000; SameSite=Lax`;
    router.refresh();
  }

  return (
    <div
      className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-50 p-0.5 text-xs"
      role="group"
      aria-label="Select country and currency"
    >
      {(["IN", "US"] as const).map((code) => {
        const m = MARKETS[code];
        const active = current === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => selectCountry(code)}
            className={`rounded-md px-2.5 py-1 font-semibold transition ${
              active
                ? "bg-stone-900 text-white shadow-xs"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            {m.flag} {m.code} ({m.currency})
          </button>
        );
      })}
    </div>
  );
}
