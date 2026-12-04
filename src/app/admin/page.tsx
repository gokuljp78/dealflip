"use client";

import { useState } from "react";
import { AGE_GROUPS, CATEGORIES, OCCASIONS } from "@/config/site";
import type { ToyProduct } from "@/lib/catalog";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [products, setProducts] = useState<ToyProduct[]>([]);
  const [error, setError] = useState("");

  // Form state
  const [name, setName] = useState("");
  const [priceIn, setPriceIn] = useState("");
  const [asinIn, setAsinIn] = useState("");
  const [priceUs, setPriceUs] = useState("");
  const [asinUs, setAsinUs] = useState("");
  const [category, setCategory] = useState<string>(CATEGORIES[0].slug);
  const [ageGroups, setAgeGroups] = useState<string[]>(["kids-5-7"]);
  const [occasions, setOccasions] = useState<string[]>(["birthday"]);
  const [shortPitch, setShortPitch] = useState("");
  const [whyParentsLoveIt, setWhyParentsLoveIt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [badge, setBadge] = useState("");

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/products", {
      headers: { "x-admin-password": password },
    });
    if (!res.ok) {
      setError("Invalid admin password");
      return;
    }
    const data = await res.json();
    setProducts(data.products);
    setAuthed(true);
  }

  async function addProduct(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify({
        name,
        priceIn: Number(priceIn || 0),
        asinIn,
        priceUs: Number(priceUs || 0),
        asinUs,
        category,
        ageGroups,
        occasions,
        shortPitch,
        whyParentsLoveIt,
        imageUrl,
        badge,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to add product");
      return;
    }
    setProducts(data.products);
    setName("");
    setPriceIn("");
    setAsinIn("");
    setPriceUs("");
    setAsinUs("");
    setShortPitch("");
    setWhyParentsLoveIt("");
    setImageUrl("");
    setBadge("");
  }

  async function togglePublish(id: string) {
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify({ action: "toggle", id }),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts(data.products);
    }
  }

  if (!authed) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-xs">
        <h1 className="text-xl font-bold text-stone-900">Curator Admin</h1>
        <p className="mt-1 text-sm text-stone-600">
          Enter your <code className="rounded bg-stone-100 px-1">ADMIN_PASSWORD</code> from{" "}
          <code className="rounded bg-stone-100 px-1">.env.local</code>.
        </p>
        <form onSubmit={login} className="mt-5 space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
            required
          />
          {error && <p className="text-xs font-medium text-red-600">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-600"
          >
            Sign In
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">
          Curator Admin ({products.length} items)
        </h1>
        <p className="text-sm text-stone-600">
          Add or vet toys with exact India (₹) and USA ($) prices in{" "}
          <code className="rounded bg-stone-100 px-1">src/data/catalog.json</code>.
        </p>
      </div>

      <form
        onSubmit={addProduct}
        className="grid gap-4 rounded-2xl border border-stone-200 bg-white p-6 sm:grid-cols-2"
      >
        <h2 className="sm:col-span-2 text-base font-bold text-stone-900">
          Add New Curated Toy
        </h2>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Product Name"
          className="sm:col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm"
          required
        />
        <input
          type="number"
          step="1"
          value={priceIn}
          onChange={(e) => setPriceIn(e.target.value)}
          placeholder="India Price ₹ (e.g. 499)"
          className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
        />
        <input
          value={asinIn}
          onChange={(e) => setAsinIn(e.target.value)}
          placeholder="Amazon.in ASIN (optional)"
          className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
        />
        <input
          type="number"
          step="0.01"
          value={priceUs}
          onChange={(e) => setPriceUs(e.target.value)}
          placeholder="USA Price $ (e.g. 19.99)"
          className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
        />
        <input
          value={asinUs}
          onChange={(e) => setAsinUs(e.target.value)}
          placeholder="Amazon.com ASIN (optional)"
          className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
        >
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.label}
            </option>
          ))}
        </select>
        <input
          value={badge}
          onChange={(e) => setBadge(e.target.value)}
          placeholder="Badge (optional, e.g. Parent Pick)"
          className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
        />
        <input
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="Image URL (optional, auto-generated if blank)"
          className="sm:col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm"
        />
        <div className="sm:col-span-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-stone-500">Ages:</span>
          {AGE_GROUPS.map((a) => (
            <label key={a.slug} className="flex items-center gap-1">
              <input
                type="checkbox"
                checked={ageGroups.includes(a.slug)}
                onChange={(e) =>
                  setAgeGroups((prev) =>
                    e.target.checked
                      ? [...prev, a.slug]
                      : prev.filter((x) => x !== a.slug)
                  )
                }
              />
              {a.shortLabel}
            </label>
          ))}
        </div>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-3 text-xs">
          <span className="font-semibold text-stone-500">Occasions:</span>
          {OCCASIONS.map((o) => (
            <label key={o.slug} className="flex items-center gap-1">
              <input
                type="checkbox"
                checked={occasions.includes(o.slug)}
                onChange={(e) =>
                  setOccasions((prev) =>
                    e.target.checked
                      ? [...prev, o.slug]
                      : prev.filter((x) => x !== o.slug)
                  )
                }
              />
              {o.label}
            </label>
          ))}
        </div>
        <textarea
          value={shortPitch}
          onChange={(e) => setShortPitch(e.target.value)}
          placeholder="Short pitch (1–2 sentences)"
          className="sm:col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm"
          rows={2}
          required
        />
        <textarea
          value={whyParentsLoveIt}
          onChange={(e) => setWhyParentsLoveIt(e.target.value)}
          placeholder="Why parents love it"
          className="sm:col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm"
          rows={2}
          required
        />
        {error && (
          <p className="sm:col-span-2 text-xs font-medium text-red-600">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="sm:col-span-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-600"
        >
          Add &amp; Publish Toy
        </button>
      </form>

      <div className="space-y-3">
        {products.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between rounded-xl border border-stone-200 bg-white p-4"
          >
            <div>
              <p className="font-semibold text-stone-900">
                {p.name}{" "}
                <span className="ml-2 text-xs font-normal text-stone-500">
                  {p.markets.IN?.available ? `🇮🇳 ₹${p.markets.IN.price}` : ""}{" "}
                  {p.markets.US?.available ? `🇺🇸 $${p.markets.US.price}` : ""}
                </span>
              </p>
              <p className="text-xs text-stone-600">{p.shortPitch}</p>
            </div>
            <button
              onClick={() => togglePublish(p.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                p.published
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-stone-100 text-stone-600"
              }`}
            >
              {p.published ? "Published" : "Draft"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
