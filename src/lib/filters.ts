import { CATEGORIES, categoryById, groupOf } from "./catalog";
import type { Product } from "./types";

export interface Filters {
  q: string;
  groups: string[];
  cats: string[];
  brands: string[];
  min?: number;
  max?: number;
  rating: number;
  inStock: boolean;
  sale: boolean;
  specs: Record<string, string[]>;
  sort: string;
}

const list = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);
const num = (v: string | null) => (v && !isNaN(+v) ? +v : undefined);

export function parseFilters(sp: URLSearchParams): Filters {
  const specs: Record<string, string[]> = {};
  sp.forEach((v, k) => {
    if (k.startsWith("s_")) specs[k.slice(2)] = list(v);
  });
  return {
    q: sp.get("q") ?? "",
    groups: list(sp.get("group")),
    cats: list(sp.get("cat")),
    brands: list(sp.get("brand")),
    min: num(sp.get("min")),
    max: num(sp.get("max")),
    rating: num(sp.get("rating")) ?? 0,
    inStock: sp.get("stock") === "1",
    sale: sp.get("sale") === "1",
    specs,
    sort: sp.get("sort") ?? "featured",
  };
}

/** The single category whose spec filters apply, if any. */
export function activeCategory(f: Filters) {
  if (f.cats.length === 1) return categoryById(f.cats[0]);
  return undefined;
}

type Facet = "group" | "cat" | "brand" | "price" | "rating" | `spec:${string}`;

/** Apply all filters except the one named in `skip` (used for facet counts). */
export function applyFilters(products: Product[], f: Filters, skip?: Facet) {
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((p) => {
    if (words.length) {
      const hay = `${p.name} ${p.brand} ${categoryById(p.category)?.name} ${Object.values(p.specs).join(" ")}`.toLowerCase();
      if (!words.every((w) => hay.includes(w))) return false;
    }
    if (skip !== "group" && f.groups.length && !f.groups.includes(groupOf(p.category))) return false;
    if (skip !== "cat" && f.cats.length && !f.cats.includes(p.category)) return false;
    if (skip !== "brand" && f.brands.length && !f.brands.includes(p.brand)) return false;
    if (skip !== "price") {
      if (f.min !== undefined && p.price < f.min) return false;
      if (f.max !== undefined && p.price > f.max) return false;
    }
    if (skip !== "rating" && f.rating && p.rating < f.rating) return false;
    if (f.inStock && p.stock === 0) return false;
    if (f.sale && !p.oldPrice) return false;
    for (const [key, vals] of Object.entries(f.specs)) {
      if (skip === `spec:${key}` || !vals.length) continue;
      if (!vals.includes(p.specs[key])) return false;
    }
    return true;
  });
}

const UNIT: Record<string, number> = { tb: 1000, gb: 1, mb: 0.001 };

/** Sort spec values sensibly: "16 GB" < "1 TB", "650 W" < "1000 W". */
export function compareSpec(a: string, b: string) {
  const parse = (s: string) => {
    const m = s.match(/^([\d.]+)\s*(tb|gb|mb)?/i);
    return m ? parseFloat(m[1]) * (UNIT[m[2]?.toLowerCase() ?? ""] ?? 1) : NaN;
  };
  const x = parse(a);
  const y = parse(b);
  if (!isNaN(x) && !isNaN(y) && x !== y) return x - y;
  return a.localeCompare(b, undefined, { numeric: true });
}

export const SORTS: [string, string][] = [
  ["featured", "Featured"],
  ["price-asc", "Price: low to high"],
  ["price-desc", "Price: high to low"],
  ["rating", "Top rated"],
  ["popular", "Most reviewed"],
  ["newest", "Newest"],
  ["discount", "Biggest discount"],
  ["name", "Name A–Z"],
];

export function sortProducts(products: Product[], sort: string) {
  const arr = [...products];
  const disc = (p: Product) => (p.oldPrice ? (p.oldPrice - p.price) / p.oldPrice : 0);
  switch (sort) {
    case "price-asc":
      return arr.sort((a, b) => a.price - b.price);
    case "price-desc":
      return arr.sort((a, b) => b.price - a.price);
    case "rating":
      return arr.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    case "popular":
      return arr.sort((a, b) => b.reviews - a.reviews);
    case "newest":
      return arr.sort((a, b) => b.added.localeCompare(a.added));
    case "discount":
      return arr.sort((a, b) => disc(b) - disc(a));
    case "name":
      return arr.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return arr.sort(
        (a, b) =>
          Number(!!b.featured) - Number(!!a.featured) ||
          Number(b.stock > 0) - Number(a.stock > 0) ||
          b.rating - a.rating,
      );
  }
}

export const categoriesForGroups = (groups: string[]) =>
  groups.length ? CATEGORIES.filter((c) => groups.includes(c.group)) : CATEGORIES;
