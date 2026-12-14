import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GROUPS, PRODUCTS, categoryById, productBySlug } from "@/lib/catalog";
import { discountPct, money } from "@/lib/format";
import Stars from "@/components/Stars";
import ProductCard from "@/components/ProductCard";
import BuyBox from "@/components/BuyBox";
import Gallery from "@/components/Gallery";
import { Return, Shield, Truck } from "@/components/Icons";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  return { title: p ? `${p.name} — VoltForge` : "Not found" };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const cat = categoryById(p.category)!;
  const group = GROUPS.find((g) => g.id === cat.group)!;
  const off = discountPct(p.price, p.oldPrice);
  const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id)
    .sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price))
    .slice(0, 4);
  const highlights = Object.entries(p.specs).slice(0, 4);
  const warranty = cat.group === "prebuilt" ? (cat.id === "workstation" ? "3-year warranty" : "2-year warranty") : "Manufacturer warranty";

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-zinc-500">
        <Link href="/" className="hover:text-white">Home</Link>
        <span>/</span>
        <Link href={`/shop?group=${group.id}`} className="hover:text-white">{group.name}</Link>
        <span>/</span>
        <Link href={`/shop?cat=${cat.id}`} className="hover:text-white">{cat.name}</Link>
      </nav>

      <div className="grid gap-10 md:grid-cols-[1.1fr_1fr]">
        <Gallery
          images={p.images}
          alt={p.name}
          badge={
            off > 0 ? (
              <span className="absolute left-4 top-4 rounded-full bg-volt px-3 py-1.5 text-sm font-bold text-ink">Save {off}%</span>
            ) : undefined
          }
        />

        <div className="md:sticky md:top-24 md:self-start">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
            <span className="text-volt">{p.brand}</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">{cat.name}</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight">{p.name}</h1>
          <div className="mt-3">
            <Stars rating={p.rating} reviews={p.reviews} size="md" />
          </div>

          <div className="card mt-6 p-6">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-display text-5xl font-bold">{money(p.price)}</span>
              {p.oldPrice && (
                <>
                  <span className="text-lg text-zinc-500 line-through">{money(p.oldPrice)}</span>
                  <span className="rounded-full bg-volt/15 px-2.5 py-1 text-xs font-semibold text-volt">
                    You save {money(p.oldPrice - p.price)}
                  </span>
                </>
              )}
            </div>
            <div className="mt-1 text-sm text-zinc-500">or {money(p.price / 12)}/mo for 12 months</div>

            <div
              className={`mt-5 flex items-center gap-2 text-sm font-medium ${
                p.stock === 0 ? "text-rose-400" : p.stock < 5 ? "text-amber-300" : "text-emerald-400"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${p.stock === 0 ? "bg-rose-400" : p.stock < 5 ? "bg-amber-300" : "animate-pulse bg-emerald-400"}`} />
              {p.stock === 0 ? "Out of stock" : p.stock < 5 ? `Only ${p.stock} left — order soon` : "In stock · ships in 1–2 business days"}
            </div>

            <div className="mt-5">
              <BuyBox id={p.id} stock={p.stock} />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-line pt-5 text-xs text-zinc-400">
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Truck className="h-5 w-5 text-volt" /> Free shipping over $99
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Return className="h-5 w-5 text-volt" /> 30-day returns
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Shield className="h-5 w-5 text-volt" /> {warranty}
              </div>
            </div>
          </div>

          <p className="mt-6 leading-relaxed text-zinc-300">{p.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-2">
            {highlights.map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-line bg-white/[0.02] px-4 py-3">
                <div className="text-xs text-zinc-500">{k}</div>
                <div className="font-medium">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="mb-6 font-display text-3xl font-bold">Specifications</h2>
        <div className="card overflow-hidden">
          <dl className="grid sm:grid-cols-2">
            {[["Brand", p.brand], ["Category", cat.name], ...Object.entries(p.specs)].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line px-6 py-4 text-sm sm:odd:border-r">
                <dt className="text-zinc-400">{k}</dt>
                <dd className="text-right font-medium">
                  {cat.filters.includes(k) ? (
                    <Link
                      href={`/shop?cat=${cat.id}&s_${encodeURIComponent(k)}=${encodeURIComponent(v)}`}
                      className="underline decoration-white/20 underline-offset-4 hover:text-volt hover:decoration-volt"
                    >
                      {v}
                    </Link>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-display text-3xl font-bold">You might also like</h2>
            <Link href={`/shop?cat=${cat.id}`} className="text-sm text-zinc-300 hover:text-volt">
              All {cat.name.toLowerCase()} →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
