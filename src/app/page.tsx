import Link from "next/link";
import Image from "next/image";
import { BRANDS, CATEGORIES, PRODUCTS, productBySlug } from "@/lib/catalog";
import { HERO, categoryImage } from "@/lib/images";
import { discountPct, money } from "@/lib/format";
import ProductCard from "@/components/ProductCard";
import ProductTabs from "@/components/ProductTabs";
import Countdown from "@/components/Countdown";
import AddToCartButton from "@/components/AddToCartButton";
import Stars from "@/components/Stars";
import { ArrowRight, Check, Return, Shield, Truck, Wrench } from "@/components/Icons";

const inStock = PRODUCTS.filter((p) => p.stock > 0);

export default function Home() {
  const deals = inStock
    .filter((p) => p.oldPrice)
    .sort((a, b) => discountPct(b.price, b.oldPrice) - discountPct(a.price, a.oldPrice))
    .slice(0, 4);
  const dealOfDay = deals[0];
  const flagship = productBySlug("apex-pro-rtx-5080-gaming-pc")!;

  const tabs = [
    { label: "Trending", products: inStock.filter((p) => p.featured).slice(0, 8) },
    { label: "Top rated", products: [...inStock].sort((a, b) => b.rating - a.rating).slice(0, 8) },
    { label: "New arrivals", products: [...inStock].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 8) },
  ];

  return (
    <div className="overflow-x-clip">
      {/* ───────── Hero ───────── */}
      <section className="mx-auto max-w-7xl px-4 pt-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-line">
          <Image src={HERO.main} alt="RGB gaming desk setup" fill priority sizes="100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />

          <div className="grid items-end gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_340px] lg:p-16">
            <div className="max-w-2xl animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-volt/30 bg-volt/10 px-3 py-1 text-xs font-semibold text-volt">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt" /> RTX 50 &amp; RX 9000 series in stock
              </span>
              <h1 className="mt-6 font-display text-5xl font-bold leading-[0.95] sm:text-7xl">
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
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
                {[
                  ["100+", "Products in stock"],
                  ["24h", "Stress test per PC"],
                  ["4.8★", "Average review"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <dt className="font-display text-3xl font-bold">{v}</dt>
                    <dd className="text-xs text-zinc-400">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {dealOfDay && (
              <Link
                href={`/product/${dealOfDay.slug}`}
                className="group hidden rounded-3xl border border-white/10 bg-ink/60 p-3 backdrop-blur-xl transition hover:border-volt/40 lg:block"
              >
                <div className="flex items-center justify-between px-2 pb-3 pt-1 text-xs">
                  <span className="font-semibold uppercase tracking-wider text-volt">Deal of the day</span>
                  <span className="text-zinc-400">
                    Ends in <Countdown compact />
                  </span>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image src={dealOfDay.images[0]} alt={dealOfDay.name} fill sizes="340px" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-volt px-2.5 py-1 text-xs font-bold text-ink">
                    −{discountPct(dealOfDay.price, dealOfDay.oldPrice)}%
                  </span>
                </div>
                <div className="px-2 pb-1 pt-3">
                  <div className="line-clamp-1 font-medium">{dealOfDay.name}</div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display text-2xl font-semibold text-volt">{money(dealOfDay.price)}</span>
                    <span className="text-sm text-zinc-500 line-through">{money(dealOfDay.oldPrice!)}</span>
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
          <div className="flex w-max animate-marquee gap-14 pr-14">
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <span key={i} className="font-display text-xl font-semibold whitespace-nowrap text-zinc-600 transition hover:text-zinc-300">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Bento departments ───────── */}
      <section className="mx-auto mt-20 max-w-7xl px-4">
        <SectionHead eyebrow="Departments" title="Everything for your setup" />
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
          <BentoTile href="/shop?sale=1" image={HERO.build} title="Winter deals" text="Up to 15% off" accent />
        </div>
      </section>

      {/* ───────── Category rail ───────── */}
      <section className="mx-auto mt-20 max-w-7xl px-4">
        <SectionHead eyebrow="Categories" title="Shop by category" href="/shop" link="All products" />
        <div className="no-scrollbar -mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2">
          {CATEGORIES.map((c) => (
            <Link key={c.id} href={`/shop?cat=${c.id}`} className="group w-36 shrink-0 snap-start">
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-line bg-panel">
                <Image src={categoryImage(c.id)} alt={c.name} fill sizes="144px" className="object-cover opacity-80 transition duration-500 group-hover:scale-110 group-hover:opacity-100" />
              </div>
              <div className="mt-2.5 text-center text-sm font-medium text-zinc-300 group-hover:text-volt">{c.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── Deals ───────── */}
      <section className="mx-auto mt-20 max-w-7xl px-4">
        <div className="card relative overflow-hidden p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-volt/10 blur-3xl" />
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-volt">Flash sale</div>
              <h2 className="mt-2 font-display text-4xl font-bold">Today&apos;s top deals</h2>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-zinc-400">Ends in</span>
              <Countdown />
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

      {/* ───────── Tabs ───────── */}
      <section className="mx-auto mt-20 max-w-7xl px-4">
        <SectionHead eyebrow="Featured" title="Picked by our builders" href="/shop" link="Browse all" />
        <ProductTabs tabs={tabs} />
      </section>

      {/* ───────── Flagship spotlight ───────── */}
      <section className="mx-auto mt-24 max-w-7xl px-4">
        <div className="grid overflow-hidden rounded-[2rem] border border-line bg-panel lg:grid-cols-2">
          <div className="relative min-h-80">
            <Image src={flagship.images[0]} alt={flagship.name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-panel/90 max-lg:bg-gradient-to-t" />
          </div>
          <div className="p-8 sm:p-12">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">VoltForge spotlight</div>
            <h2 className="mt-3 font-display text-4xl font-bold">{flagship.name}</h2>
            <div className="mt-3">
              <Stars rating={flagship.rating} reviews={flagship.reviews} size="md" />
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {Object.entries(flagship.specs)
                .slice(0, 6)
                .map(([k, v]) => (
                  <li key={k} className="rounded-2xl border border-line bg-white/[0.02] px-4 py-3">
                    <div className="text-xs text-zinc-500">{k}</div>
                    <div className="font-medium">{v}</div>
                  </li>
                ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <div>
                {flagship.oldPrice && <div className="text-sm text-zinc-500 line-through">{money(flagship.oldPrice)}</div>}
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

      {/* ───────── Why us ───────── */}
      <section className="mx-auto mt-24 max-w-7xl px-4">
        <SectionHead eyebrow="Why VoltForge" title="Built by enthusiasts, for enthusiasts" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Truck, "Free fast shipping", "Free on orders over $99. Most orders ship within 24 hours."],
            [Wrench, "Hand-built PCs", "Clean cable management, tuned BIOS and a 24-hour stress test."],
            [Return, "30-day returns", "Changed your mind? Send it back, no questions asked."],
            [Shield, "Up to 3-year warranty", "Covered parts and labour on every VoltForge system."],
          ].map(([Icon, t, s]) => {
            const I = Icon as typeof Truck;
            return (
              <div key={t as string} className="card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-volt/10 text-volt">
                  <I />
                </span>
                <div className="mt-5 font-display text-lg font-semibold">{t as string}</div>
                <p className="mt-1.5 text-sm text-zinc-400">{s as string}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ───────── Reviews ───────── */}
      <section className="mx-auto mt-24 max-w-7xl px-4">
        <SectionHead eyebrow="Reviews" title="Loved by 40,000+ builders" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Ordered the Vector RX 9070 XT build on Monday, gaming on it by Thursday. Cable management is immaculate.", "Jordan M.", "Prebuilt customer"],
            ["The spec filters are the best I've used — narrowed down AM5 boards with Wi-Fi 7 in about ten seconds.", "Priya K.", "First-time builder"],
            ["Support helped me pick a PSU for my 5080 and the price beat everywhere else. Will be back for a monitor.", "Sam T.", "Upgrader"],
          ].map(([q, n, r]) => (
            <figure key={n} className="card p-7">
              <div className="text-amber-300">★★★★★</div>
              <blockquote className="mt-4 text-zinc-200">&ldquo;{q}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-volt to-violet-500 font-bold text-ink">
                  {n[0]}
                </span>
                <span>
                  <span className="block font-medium">{n}</span>
                  <span className="flex items-center gap-1 text-xs text-zinc-500">
                    <Check className="h-3 w-3 text-volt" /> {r}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHead({ eyebrow, title, href, link }: { eyebrow: string; title: string; href?: string; link?: string }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-volt">{eyebrow}</div>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="hidden items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-volt sm:flex">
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
