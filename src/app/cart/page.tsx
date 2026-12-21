"use client";

import Link from "next/link";
import Image from "next/image";
import { removeFromCart, setQty, useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import { categoryById } from "@/lib/catalog";
import Summary from "@/components/OrderSummary";
import { ArrowRight, BagIcon, Close, Shield } from "@/components/Icons";

export default function CartPage() {
  const { items, subtotal, shipping, tax, total, count } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-28 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/5 text-zinc-400">
          <BagIcon className="h-9 w-9" />
        </span>
        <h1 className="mt-6 font-display text-3xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-zinc-400">Find the parts for your next build — or grab one that&apos;s ready to go.</p>
        <Link href="/shop" className="btn-volt mt-8 px-7 py-3.5">
          Start shopping <ArrowRight />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 font-display text-4xl font-bold">
        Cart <span className="text-zinc-500">({count})</span>
      </h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <ul className="space-y-3">
          {items.map(({ id, qty, product: p }) => (
            <li key={id} className="card flex gap-5 p-3 pr-5">
              <Link href={`/product/${p.slug}`} className="relative aspect-[4/3] w-32 shrink-0 overflow-hidden rounded-2xl sm:w-40">
                <Image src={p.images[0]} alt={p.name} fill sizes="160px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col py-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-zinc-500">{categoryById(p.category)?.name}</div>
                    <Link href={`/product/${p.slug}`} className="font-medium hover:text-volt">
                      {p.name}
                    </Link>
                  </div>
                  <button onClick={() => removeFromCart(id)} className="rounded-full p-1.5 text-zinc-500 hover:bg-white/5 hover:text-rose-400" aria-label="Remove">
                    <Close className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-full border border-line">
                    <button className="px-3 py-1 text-zinc-400 hover:text-white" onClick={() => setQty(id, qty - 1, p.stock)}>
                      −
                    </button>
                    <span className="w-6 text-center text-sm tabular-nums">{qty}</span>
                    <button className="px-3 py-1 text-zinc-400 hover:text-white disabled:opacity-30" disabled={qty >= p.stock} onClick={() => setQty(id, qty + 1, p.stock)}>
                      +
                    </button>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-lg font-semibold">{money(p.price * qty)}</div>
                    {qty > 1 && <div className="text-xs text-zinc-500">{money(p.price)} each</div>}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <Summary subtotal={subtotal} shipping={shipping} tax={tax} total={total}>
          {shipping > 0 && (
            <p className="mt-4 rounded-xl bg-volt/10 px-4 py-3 text-xs text-volt">
              Add {money(99 - subtotal)} more for free shipping.
            </p>
          )}
          <Link href="/checkout" className="btn-volt mt-5 w-full py-4">
            Checkout <ArrowRight />
          </Link>
          <Link href="/shop" className="mt-3 block text-center text-sm text-zinc-400 hover:text-white">
            Continue shopping
          </Link>
          <div className="mt-5 flex items-center justify-center gap-2 border-t border-line pt-4 text-xs text-zinc-500">
            <Shield className="h-4 w-4" /> Secure checkout · 30-day returns
          </div>
        </Summary>
      </div>
    </div>
  );
}
