import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/lib/catalog";
import { getProducts } from "@/lib/products";
import { HERO, categoryImage } from "@/lib/images";
import { discountPct, money } from "@/lib/format";
import ProductCard from "@/components/ProductCard";
import AddToCartButton from "@/components/AddToCartButton";
import { ArrowRight, Check, Return, Shield, Truck, Wrench } from "@/components/Icons";

export default async function Home() {
  const products = await getProducts();
  const inStock = products.filter((p) => p.stock > 0);
  const brands = [...new Set(products.map((p) => p.brand))].sort();
  const deals = inStock
    .filter((p) => p.oldPrice)
    .sort((a, b) => discountPct(b.price, b.oldPrice) - discountPct(a.price, a.oldPrice))
    .slice(0, 4);
  const topDeal = deals[0];
  const flagship = products.find((p) => p.slug === "apex-pro-rtx-5080-gaming-pc");
  const maxDiscount = deals[0] ? discountPct(deals[0].price, deals[0].oldPrice) : 0;

  const featured = inStock.filter((p) => p.featured).slice(0, 8);

  return (
    <div className="overflow-x-clip">
      {/* ───────── Hero ───────── */}
      <section className="mx-auto max-w-7xl px-4 pt-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-line">
          <Image src={HERO.main} alt="RGB gaming desk setup" fill priority sizes="100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

          <div className="grid items-end gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_340px] lg:p-16">
            <div className="max-w-2xl animate-fade-up">
              <h1 className="font-display text-5xl font-bold leading-[0.95] sm:text-7xl">
                Build it.
                <br />
                Buy it built.
                <br />
                <span className="text-volt">Play harder.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg text-zinc-300">
                Next-gen components, hand-assembled prebuilt PCs, and the gear to finish your setup — with filters that
                find the exact part you need.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/shop?group=components" className="btn-volt px-7 py-3.5">
                  Shop components <ArrowRight />
                </Link>
                <Link href="/shop?group=prebuilt" className="btn-ghost bg-ink/40 px-7 py-3.5 backdrop-blur">
                  Explore prebuilt PCs
                </Link>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-zinc-300">
                <Check className="h-4 w-4 text-volt" /> RTX 50 &amp; RX 9000 series in stock
              </p>
              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
                {[
                  [String(inStock.length), "Products in stock"],
                  ["24h", "Stress test per PC"],
                  [String(CATEGORIES.length), "Categories"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <dt className="font-display text-3xl font-bold tabular-nums">{v}</dt>
                    <dd className="text-sm text-zinc-400">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {topDeal && (
              <Link
                href={`/product/${topDeal.slug}`}
                className="group hidden rounded-3xl border border-white/10 bg-ink/60 p-3 backdrop-blur-xl transition hover:border-volt/40 lg:block"
              >
                <div className="flex items-center justify-between px-2 pb-3 pt-1 text-xs">
                  <span className="font-semibold uppercase tracking-wider text-volt">Top deal</span>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image src={topDeal.images[0]} alt={topDeal.name} fill sizes="340px" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-volt px-2.5 py-1 text-xs font-bold text-ink">
                    −{discountPct(topDeal.price, topDeal.oldPrice)}%
                  </span>
                </div>
                <div className="px-2 pb-1 pt-3">
                  <div className="line-clamp-1 font-medium">{topDeal.name}</div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display text-2xl font-semibold text-volt">{money(topDeal.price)}</span>
                    <span className="text-sm text-zinc-400 line-through">{money(topDeal.oldPrice!)}</span>
                  </div>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ───────── Brand marquee ───────── */}
      <section className="mt-10 border-y border-line py-5">
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-14 pr-14 hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
            {[...brands, ...brands].map((b, i) => {
              const copy = i >= brands.length;
              return (
                <Link
                  key={i}
                  href={`/shop?brand=${encodeURIComponent(b)}`}
                  aria-hidden={copy || undefined}
                  tabIndex={copy ? -1 : undefined}
                  className="whitespace-nowrap font-display text-xl font-semibold text-zinc-400 transition hover:text-white"
                >
                  {b}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── Bento departments ───────── */}
      <section className="mx-auto mt-20 max-w-7xl px-4">
        <SectionHead title="Everything for your setup" />
        <div className="grid gap-4 md:grid-cols-4 md:grid-rows-2 md:h-[560px]">
          <BentoTile
            href="/shop?group=prebuilt"
            image={HERO.prebuilt}
            title="Prebuilt PCs"
            text="Hand-built, 24h stress-tested, ready to plug in. From $379."
            className="md:col-span-2 md:row-span-2"
            big
          />
          <BentoTile href="/shop?group=components" image={HERO.components} title="Components" text="CPUs, GPUs, memory & more" className="md:col-span-2" />
          <BentoTile href="/shop?group=accessories" image={HERO.accessories} title="Accessories" text="Monitors, keyboards, audio" />
          {maxDiscount > 0 ? (
            <BentoTile href="/shop?sale=1" image={HERO.build} title="Deals" text={`Up to ${maxDiscount}% off`} accent />
          ) : (
            <BentoTile href="/shop?cat=gaming-pc" image={HERO.build} title="Gaming PCs" text="Built and tested for you" accent />
          )}
        </div>
      </section>

      {/* ───────── Category rail ───────── */}
      <section className="mx-auto mt-20 max-w-7xl px-4">
        <SectionHead title="Shop by category" href="/shop" link="All products" />
        <div className="no-scrollbar -mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-8 lg:gap-x-4 lg:gap-y-6 lg:overflow-visible lg:px-0">
          {CATEGORIES.map((c) => (
            <Link key={c.id} href={`/shop?cat=${c.id}`} className="group w-28 shrink-0 snap-start sm:w-36 lg:w-auto">
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-line bg-panel">
                <Image src={categoryImage(c.id)} alt={c.name} fill sizes="(max-width: 640px) 112px, 160px" className="object-cover opacity-80 transition duration-500 group-hover:scale-110 group-hover:opacity-100" />
              </div>
              <div className="mt-2.5 text-center text-sm font-medium text-zinc-300 transition group-hover:text-volt">{c.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── Deals ───────── */}
      {deals.length > 0 && (
        <section className="mx-auto mt-20 max-w-7xl px-4">
          <div className="card relative overflow-hidden p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-volt/10 blur-3xl" />
            <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-volt">Winter sale</div>
                <h2 className="mt-2 font-display text-4xl font-bold">Top deals</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {deals.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            <Link href="/shop?sale=1&sort=discount" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-volt hover:underline">
              See all deals <ArrowRight />
            </Link>
          </div>
        </section>
      )}

      {/* ───────── Featured ───────── */}
      <section className="mx-auto mt-20 max-w-7xl px-4">
        <SectionHead title="Picked by our builders" href="/shop" link="Browse all" />
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 pt-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {featured.map((p) => (
            <div key={p.id} className="flex w-[78%] shrink-0 snap-start sm:w-auto">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* ───────── Flagship spotlight ───────── */}
      {flagship && (
        <section className="mx-auto mt-24 max-w-7xl px-4">
          <div className="grid overflow-hidden rounded-[2rem] border border-line bg-panel lg:grid-cols-2">
            <div className="relative min-h-80">
              <Image src={flagship.images[0]} alt={flagship.name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-panel/90 max-lg:bg-gradient-to-t" />
            </div>
            <div className="p-8 sm:p-12">
              <h2 className="font-display text-4xl font-bold">{flagship.name}</h2>
              <dl className="mt-8 grid gap-x-8 sm:grid-cols-2">
                {Object.entries(flagship.specs)
                  .slice(0, 6)
                  .map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-4 border-t border-line py-3">
                      <dt className="text-sm text-zinc-400">{k}</dt>
                      <dd className="text-right font-medium">{v}</dd>
                    </div>
                  ))}
              </dl>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <div>
                  {flagship.oldPrice && <div className="text-sm text-zinc-400 line-through">{money(flagship.oldPrice)}</div>}
                  <div className="font-display text-4xl font-bold text-volt">{money(flagship.price)}</div>
                </div>
                <AddToCartButton id={flagship.id} variant="full" />
                <Link href={`/product/${flagship.slug}`} className="text-sm text-zinc-300 underline-offset-4 hover:underline">
                  Full specs
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ───────── Why us ───────── */}
      <section className="mx-auto mt-24 max-w-7xl px-4">
        <SectionHead title="Built by enthusiasts, for enthusiasts" />
        <div className="grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Truck, "Free fast shipping", "Free on orders over $99. Most orders ship within 24 hours."],
            [Wrench, "Hand-built PCs", "Clean cable management, tuned BIOS and a 24-hour stress test."],
            [Return, "30-day returns", "Changed your mind? Send it back, no questions asked."],
            [Shield, "Up to 3-year warranty", "Covered parts and labour on every VoltForge system."],
          ].map(([Icon, t, s]) => {
            const I = Icon as typeof Truck;
            return (
              <div
                key={t as string}
                className="flex gap-4 border-line py-6 max-sm:[&:not(:first-child)]:border-t sm:px-6 sm:[&:nth-child(even)]:border-l lg:border-l lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0 sm:max-lg:[&:nth-child(n+3)]:border-t"
              >
                <I className="mt-0.5 h-5 w-5 shrink-0 text-volt" />
                <div>
                  <div className="font-display text-lg font-semibold">{t as string}</div>
                  <p className="mt-1 text-sm text-zinc-400">{s as string}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function SectionHead({ title, href, link }: { title: string; href?: string; link?: string }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      {href && (
        <Link href={href} className="flex shrink-0 items-center gap-1.5 py-2 text-sm font-medium text-zinc-300 transition hover:text-volt">
          {link} <ArrowRight />
        </Link>
      )}
    </div>
  );
}

function BentoTile({
  href,
  image,
  title,
  text,
  className = "",
  big,
  accent,
}: {
  href: string;
  image: string;
  title: string;
  text: string;
  className?: string;
  big?: boolean;
  accent?: boolean;
}) {
  return (
    <Link href={href} className={`group relative isolate flex min-h-64 overflow-hidden rounded-[1.75rem] border border-line ${className}`}>
      <Image src={image} alt="" fill sizes={big ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"} className="-z-10 object-cover transition duration-700 group-hover:scale-105" />
      <div className={`absolute inset-0 -z-10 ${accent ? "bg-gradient-to-t from-volt/90 via-volt/30 to-transparent" : "bg-gradient-to-t from-ink via-ink/40 to-transparent"}`} />
      <div className="mt-auto flex w-full items-end justify-between gap-4 p-6">
        <div>
          <h3 className={`font-display font-bold ${big ? "text-4xl" : "text-2xl"} ${accent ? "text-ink" : ""}`}>{title}</h3>
          <p className={`mt-1 text-sm ${accent ? "text-ink/80" : "text-zinc-300"}`}>{text}</p>
        </div>
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition group-hover:translate-x-1 ${
            accent ? "bg-ink text-volt" : "bg-white text-ink"
          }`}
        >
          <ArrowRight />
        </span>
      </div>
    </Link>
  );
}
