import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { categoryById } from "@/lib/catalog";
import { discountPct, money } from "@/lib/format";
import Stars from "./Stars";
import AddToCartButton from "./AddToCartButton";

export const isNew = (p: Product) => p.added >= "2026-10-15";

export default function ProductCard({ product: p, layout = "grid" }: { product: Product; layout?: "grid" | "list" }) {
  const off = discountPct(p.price, p.oldPrice);
  const cat = categoryById(p.category);
  const badges = (
    <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
      {off > 0 && <span className="rounded-full bg-volt px-2.5 py-1 text-[11px] font-bold text-ink">−{off}%</span>}
      {isNew(p) && <span className="rounded-full bg-violet-500 px-2.5 py-1 text-[11px] font-bold text-white">NEW</span>}
      {p.stock === 0 && (
        <span className="rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-zinc-300 backdrop-blur">Sold out</span>
      )}
      {p.stock > 0 && p.stock < 5 && (
        <span className="rounded-full bg-amber-400/90 px-2.5 py-1 text-[11px] font-bold text-ink">Only {p.stock} left</span>
      )}
    </div>
  );
  const images = (
    <>
      <Image
        src={p.images[0]}
        alt={p.name}
        fill
        sizes={layout === "list" ? "240px" : "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"}
        className={`object-cover transition duration-700 group-hover:scale-105 ${p.images[1] ? "group-hover:opacity-0" : ""} ${p.stock === 0 ? "grayscale" : ""}`}
      />
      {p.images[1] && (
        <Image
          src={p.images[1]}
          alt=""
          fill
          sizes={layout === "list" ? "240px" : "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"}
          className="object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
    </>
  );

  if (layout === "list") {
    return (
      <Link href={`/product/${p.slug}`} className="card group flex gap-5 overflow-hidden p-3 transition hover:border-line-strong">
        <div className="relative aspect-[4/3] w-56 shrink-0 overflow-hidden rounded-2xl bg-panel-2">
          {images}
          {badges}
        </div>
        <div className="flex flex-1 flex-col py-2 pr-2">
          <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            {p.brand} · {cat?.name}
          </div>
          <h3 className="mt-1 font-display text-lg font-semibold leading-snug group-hover:text-volt">{p.name}</h3>
          <div className="mt-1.5">
            <Stars rating={p.rating} reviews={p.reviews} />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {Object.entries(p.specs)
              .slice(0, 5)
              .map(([k, v]) => (
                <span key={k} className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300">
                  <span className="text-zinc-500">{k}</span> {v}
                </span>
              ))}
          </div>
          <div className="mt-auto flex items-end justify-between pt-3">
            <Price p={p} />
            <AddToCartButton id={p.id} disabled={p.stock === 0} />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/product/${p.slug}`} className="card group flex flex-col overflow-hidden p-2 transition duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_20px_60px_-20px_rgb(0_0_0/0.8)]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[0.9rem] bg-panel-2">
        {images}
        {badges}
      </div>
      <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-3.5">
        <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-zinc-500">
          <span>{p.brand}</span>
          <span>{cat?.name}</span>
        </div>
        <h3 className="mt-1.5 line-clamp-2 min-h-[2.75rem] font-medium leading-snug text-zinc-100 transition group-hover:text-white">
          {p.name}
        </h3>
        <div className="mt-2">
          <Stars rating={p.rating} reviews={p.reviews} />
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <Price p={p} />
          <AddToCartButton id={p.id} disabled={p.stock === 0} />
        </div>
      </div>
    </Link>
  );
}

function Price({ p }: { p: Product }) {
  return (
    <div>
      {p.oldPrice && <div className="text-xs text-zinc-500 line-through">{money(p.oldPrice)}</div>}
      <div className={`font-display text-xl font-semibold ${p.oldPrice ? "text-volt" : "text-white"}`}>{money(p.price)}</div>
    </div>
  );
}
