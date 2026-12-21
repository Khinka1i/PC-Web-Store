"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES, GROUPS, categoryById } from "@/lib/catalog";
import { HERO, categoryImage } from "@/lib/images";
import {
  SORTS,
  activeCategory,
  applyFilters,
  categoriesForGroups,
  compareSpec,
  parseFilters,
  sortProducts,
} from "@/lib/filters";
import { money } from "@/lib/format";
import ProductCard from "./ProductCard";
import { useProducts } from "./ProductsProvider";
import { Chevron, Close, Grid, List, SearchIcon, Sliders } from "./Icons";

const PAGE = 24;
const PRICE_PRESETS: [string, number | undefined, number | undefined][] = [
  ["Under $100", undefined, 100],
  ["$100–300", 100, 300],
  ["$300–800", 300, 800],
  ["$800–2k", 800, 2000],
  ["$2k+", 2000, undefined],
];

export default function Shop() {
  const PRODUCTS = useProducts();
  const BRANDS = useMemo(() => [...new Set(PRODUCTS.map((p) => p.brand))].sort(), [PRODUCTS]);
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const f = useMemo(() => parseFilters(new URLSearchParams(sp.toString())), [sp]);
  const [shown, setShown] = useState(PAGE);
  const [drawer, setDrawer] = useState(false);
  const [layout, setLayout] = useState<"grid" | "list">("grid");

  function update(changes: Record<string, string | null>) {
    const next = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(changes)) {
      if (v === null || v === "") next.delete(k);
      else next.set(k, v);
    }
    setShown(PAGE);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }
  const clearAll = () => router.replace(pathname, { scroll: false });

  function toggle(key: string, current: string[], value: string, extra: Record<string, string | null> = {}) {
    const nextVals = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
    update({ [key]: nextVals.join(","), ...extra });
  }

  const clearSpecs = () => Object.fromEntries(Object.keys(f.specs).map((k) => [`s_${k}`, null]));

  const results = useMemo(() => sortProducts(applyFilters(PRODUCTS, f), f.sort), [PRODUCTS, f]);
  const cat = activeCategory(f);

  const groupCounts = countBy(applyFilters(PRODUCTS, f, "group"), (p) => categoryById(p.category)!.group);
  const catCounts = countBy(applyFilters(PRODUCTS, f, "cat"), (p) => p.category);
  const brandCounts = countBy(applyFilters(PRODUCTS, f, "brand"), (p) => p.brand);
  const visibleBrands = BRANDS.filter((b) => brandCounts[b] || f.brands.includes(b));
  const priced = applyFilters(PRODUCTS, f, "price").map((p) => p.price);

  const specFacets =
    cat?.filters.map((key) => {
      const pool = applyFilters(PRODUCTS, f, `spec:${key}`);
      const allVals = [
        ...new Set(PRODUCTS.filter((p) => p.category === cat.id).map((p) => p.specs[key]).filter(Boolean)),
      ].sort(compareSpec);
      return { key, values: allVals, counts: countBy(pool, (p) => p.specs[key]) };
    }) ?? [];

  const chips: { label: string; clear: Record<string, string | null> }[] = [];
  if (f.q) chips.push({ label: `“${f.q}”`, clear: { q: null } });
  f.groups.forEach((g) =>
    chips.push({ label: GROUPS.find((x) => x.id === g)?.name ?? g, clear: { group: f.groups.filter((x) => x !== g).join(",") } }),
  );
  f.cats.forEach((c) =>
    chips.push({ label: categoryById(c)?.name ?? c, clear: { cat: f.cats.filter((x) => x !== c).join(","), ...clearSpecs() } }),
  );
  f.brands.forEach((b) => chips.push({ label: b, clear: { brand: f.brands.filter((x) => x !== b).join(",") } }));
  if (f.min !== undefined || f.max !== undefined)
    chips.push({
      label: `${f.min !== undefined ? money(f.min) : "$0"} – ${f.max !== undefined ? money(f.max) : "any"}`,
      clear: { min: null, max: null },
    });
  if (f.inStock) chips.push({ label: "In stock", clear: { stock: null } });
  if (f.sale) chips.push({ label: "On sale", clear: { sale: null } });
  Object.entries(f.specs).forEach(([k, vals]) =>
    vals.forEach((v) => chips.push({ label: `${k}: ${v}`, clear: { [`s_${k}`]: vals.filter((x) => x !== v).join(",") } })),
  );

  const group = f.groups.length === 1 ? GROUPS.find((g) => g.id === f.groups[0]) : undefined;
  const title = cat ? cat.name : group ? group.name : f.sale ? "Deals" : f.q ? `“${f.q}”` : "All products";
  const subtitle = cat
    ? "Use the spec filters on the left to narrow it down."
    : group
      ? group.blurb
      : f.sale
        ? "Reduced prices on components, PCs and gear."
        : f.q
          ? "Search results"
          : "Components, prebuilt PCs and accessories.";
  const bannerImage = cat
    ? categoryImage(cat.id)
    : group
      ? HERO[group.id]
      : f.sale
        ? HERO.build
        : HERO.main;
  const railCats = categoriesForGroups(f.groups.length ? f.groups : cat ? [cat.group] : []);

  const sidebar = (
    <div className="space-y-1 text-sm">
      <Section title="Department">
        {GROUPS.map((g) => (
          <Check key={g.id} label={g.name} count={groupCounts[g.id] ?? 0} checked={f.groups.includes(g.id)} onChange={() => toggle("group", f.groups, g.id)} />
        ))}
      </Section>

      {specFacets.map(({ key, values, counts }) => (
        <Section key={key} title={key} highlight>
          {values.map((v) => (
            <Check
              key={v}
              label={v}
              count={counts[v] ?? 0}
              checked={f.specs[key]?.includes(v) ?? false}
              onChange={() => toggle(`s_${key}`, f.specs[key] ?? [], v)}
            />
          ))}
        </Section>
      ))}

      <Section title="Category" defaultOpen={!cat}>
        {categoriesForGroups(f.groups).map((c) => (
          <Check key={c.id} label={c.name} count={catCounts[c.id] ?? 0} checked={f.cats.includes(c.id)} onChange={() => toggle("cat", f.cats, c.id, clearSpecs())} />
        ))}
      </Section>
      {!cat && (
        <p className="my-3 rounded-2xl border border-dashed border-volt/25 bg-volt/[0.04] p-3.5 text-xs leading-relaxed text-zinc-400">
          <b className="text-volt">Tip:</b> pick one category to unlock spec filters — socket, VRAM, capacity, refresh rate and more.
        </p>
      )}

      <Section title="Price">
        <PriceRange key={`${f.min}-${f.max}`} min={f.min} max={f.max} hint={priced} onApply={(min, max) => update({ min, max })} />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {PRICE_PRESETS.map(([label, min, max]) => {
            const active = f.min === min && f.max === max;
            return (
              <button
                key={label}
                onClick={() => (active ? update({ min: null, max: null }) : update({ min: min?.toString() ?? null, max: max?.toString() ?? null }))}
                className={`rounded-full border px-3 py-1 text-xs transition ${
                  active ? "border-volt bg-volt text-ink" : "border-line text-zinc-300 hover:border-line-strong"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </Section>

      <Section title="Brand">
        <div className="no-scrollbar max-h-60 overflow-y-auto">
          {visibleBrands.map((b) => (
            <Check key={b} label={b} count={brandCounts[b] ?? 0} checked={f.brands.includes(b)} onChange={() => toggle("brand", f.brands, b)} />
          ))}
        </div>
      </Section>

      <Section title="Availability">
        <Toggle label="In stock only" checked={f.inStock} onChange={() => update({ stock: f.inStock ? null : "1" })} />
        <Toggle label="On sale" checked={f.sale} onChange={() => update({ sale: f.sale ? null : "1" })} />
      </Section>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6">
      {/* Banner */}
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-line">
        <Image key={bannerImage} src={bannerImage} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="px-8 py-10 sm:px-12 sm:py-14">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-volt">{cat ? GROUPS.find((g) => g.id === cat.group)?.name : "Shop"}</div>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">{title}</h1>
          <p className="mt-2 text-zinc-300">{subtitle}</p>
        </div>
      </div>

      {/* Category rail */}
      <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1">
        {railCats.map((c) => {
          const active = f.cats.length === 1 && f.cats[0] === c.id;
          return (
            <button
              key={c.id}
              onClick={() => update({ cat: active ? null : c.id, ...clearSpecs() })}
              className={`flex shrink-0 items-center gap-2 rounded-full border py-1 pl-1 pr-4 text-sm transition ${
                active ? "border-volt bg-volt/10 text-volt" : "border-line text-zinc-300 hover:border-line-strong hover:text-white"
              }`}
            >
              <span className="relative h-8 w-8 overflow-hidden rounded-full">
                <Image src={categoryImage(c.id)} alt="" fill sizes="32px" className="object-cover" />
              </span>
              {c.name}
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex gap-8">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="no-scrollbar sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-8">
            <div className="mb-2 flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-lg font-semibold">
                <Sliders /> Filters
              </span>
              {chips.length > 0 && (
                <button onClick={clearAll} className="text-xs text-zinc-400 hover:text-volt">
                  Reset
                </button>
              )}
            </div>
            {sidebar}
          </div>
        </aside>

        {drawer && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDrawer(false)} />
            <div className="absolute inset-y-0 left-0 flex w-80 max-w-[88%] flex-col bg-panel">
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <span className="font-display text-lg font-semibold">Filters</span>
                <button onClick={() => setDrawer(false)} className="rounded-full p-2 hover:bg-white/5">
                  <Close />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-3">{sidebar}</div>
              <div className="border-t border-line p-4">
                <button onClick={() => setDrawer(false)} className="btn-volt w-full py-3">
                  Show {results.length} results
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-zinc-400">
              <b className="text-white">{results.length}</b> {results.length === 1 ? "product" : "products"}
            </p>
            <div className="flex items-center gap-2">
              <button onClick={() => setDrawer(true)} className="btn-ghost px-4 py-2 text-sm lg:hidden">
                <Sliders /> Filters {chips.length > 0 && <span className="rounded-full bg-volt px-1.5 text-xs text-ink">{chips.length}</span>}
              </button>
              <div className="relative">
                <select
                  value={f.sort}
                  onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })}
                  className="appearance-none rounded-full border border-line bg-panel py-2 pl-4 pr-9 text-sm outline-none hover:border-line-strong"
                >
                  {SORTS.map(([v, l]) => (
                    <option key={v} value={v}>
                      {l}
                    </option>
                  ))}
                </select>
                <Chevron className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              </div>
              <div className="hidden rounded-full border border-line p-1 sm:flex">
                {(["grid", "list"] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLayout(l)}
                    aria-label={`${l} view`}
                    className={`rounded-full p-1.5 transition ${layout === l ? "bg-white text-ink" : "text-zinc-400 hover:text-white"}`}
                  >
                    {l === "grid" ? <Grid /> : <List />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {chips.length > 0 && (
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {chips.map((c, i) => (
                <button
                  key={i}
                  onClick={() => update(c.clear)}
                  className="flex items-center gap-1.5 rounded-full border border-line bg-white/[0.04] py-1 pl-3 pr-2 text-xs text-zinc-200 transition hover:border-rose-400/50 hover:text-rose-300"
                >
                  {c.label} <Close className="h-3.5 w-3.5" />
                </button>
              ))}
              <button onClick={clearAll} className="px-2 text-xs font-medium text-volt hover:underline">
                Clear all
              </button>
            </div>
          )}

          {results.length === 0 ? (
            <div className="card flex flex-col items-center px-6 py-20 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/5 text-zinc-400">
                <SearchIcon />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold">No matches</h3>
              <p className="mt-1 text-sm text-zinc-400">
                {f.q
                  ? `Nothing matches “${f.q}” with these filters. Check the spelling, or browse a category.`
                  : "Try removing a filter or widening your price range."}
              </p>
              {f.q && (
                <ul className="mt-5 flex max-w-xl flex-wrap justify-center gap-2">
                  {CATEGORIES.map((c) => (
                    <li key={c.id}>
                      <Link
                        href={`/shop?cat=${c.id}`}
                        className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-zinc-200 transition hover:border-volt hover:text-volt"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <button onClick={clearAll} className="btn-volt mt-6 px-6 py-2.5 text-sm">
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <div className={layout === "grid" ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3" : "flex flex-col gap-3"}>
                {results.slice(0, shown).map((p) => (
                  <ProductCard key={p.id} product={p} layout={layout} />
                ))}
              </div>
              {shown < results.length && (
                <div className="mt-10 flex flex-col items-center gap-3">
                  <div className="h-1 w-48 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full bg-volt" style={{ width: `${(shown / results.length) * 100}%` }} />
                  </div>
                  <p className="text-xs text-zinc-500">
                    Showing {shown} of {results.length}
                  </p>
                  <button onClick={() => setShown((s) => s + PAGE)} className="btn-ghost px-8 py-3 text-sm">
                    Load more
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function countBy<T>(arr: T[], key: (x: T) => string | undefined) {
  const out: Record<string, number> = {};
  for (const x of arr) {
    const k = key(x);
    if (k) out[k] = (out[k] ?? 0) + 1;
  }
  return out;
}

function Section({
  title,
  children,
  highlight,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  highlight?: boolean;
  defaultOpen?: boolean;
}) {
  return (
    <details open={defaultOpen} className="group border-b border-line py-3">
      <summary className="flex cursor-pointer list-none items-center justify-between py-1 [&::-webkit-details-marker]:hidden">
        <span className={`text-xs font-semibold uppercase tracking-wider ${highlight ? "text-volt" : "text-zinc-400"}`}>{title}</span>
        <Chevron className="h-4 w-4 text-zinc-500 transition group-open:rotate-180" />
      </summary>
      <div className="pt-2">{children}</div>
    </details>
  );
}

function Check({ label, count, checked, onChange }: { label: string; count?: number; checked: boolean; onChange: () => void }) {
  const disabled = count === 0 && !checked;
  return (
    <label
      className={`flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 transition ${
        disabled ? "cursor-default text-zinc-600" : "cursor-pointer text-zinc-300 hover:bg-white/[0.03] hover:text-white"
      }`}
    >
      <span
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition ${
          checked ? "border-volt bg-volt" : "border-white/25"
        }`}
      >
        {checked && (
          <svg viewBox="0 0 24 24" className="h-3 w-3 text-ink" fill="none" stroke="currentColor" strokeWidth="3.5">
            <path d="m5 12 5 5 9-10" />
          </svg>
        )}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} disabled={disabled} onChange={onChange} />
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className="text-xs tabular-nums text-zinc-500">{count}</span>}
    </label>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-lg px-1.5 py-2 text-zinc-300 hover:text-white">
      {label}
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      <span className={`relative h-5 w-9 rounded-full transition ${checked ? "bg-volt" : "bg-white/15"}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${checked ? "left-[18px] bg-ink" : "left-0.5"}`} />
      </span>
    </label>
  );
}

function PriceRange({
  min,
  max,
  hint,
  onApply,
}: {
  min?: number;
  max?: number;
  hint: number[];
  onApply: (min: string | null, max: string | null) => void;
}) {
  const [lo, setLo] = useState(min?.toString() ?? "");
  const [hi, setHi] = useState(max?.toString() ?? "");
  const lowest = hint.length ? Math.min(...hint) : 0;
  const highest = hint.length ? Math.max(...hint) : 0;
  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        onApply(lo || null, hi || null);
      }}
    >
      {[
        [lo, setLo, `$${lowest}`],
        [hi, setHi, `$${highest}`],
      ].map(([v, set, ph], i) => (
        <div key={i} className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500">{i ? "Max" : "Min"}</span>
          <input
            inputMode="numeric"
            placeholder={ph as string}
            value={v as string}
            onChange={(e) => (set as (s: string) => void)(e.target.value.replace(/\D/g, ""))}
            className="w-full rounded-xl border border-line bg-white/[0.03] py-2 pl-11 pr-2 text-sm outline-none focus:border-volt/50"
          />
        </div>
      ))}
      <button className="rounded-xl bg-white/10 px-3 py-2 text-sm font-medium hover:bg-white/15">Go</button>
    </form>
  );
}
