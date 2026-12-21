"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { removeFromCart, setQty, useCart } from "@/lib/cart";
import { closeCartDrawer, useCartDrawer } from "@/lib/ui";
import { money } from "@/lib/format";
import { BagIcon, Check, Close, Truck } from "./Icons";

const FREE_SHIP = 99;

export default function CartDrawer() {
  const { isOpen, added } = useCartDrawer();
  const { items, subtotal, count } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCartDrawer();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;
  const progress = Math.min(100, (subtotal / FREE_SHIP) * 100);
  const addedItem = items.find((i) => i.id === added);

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeCartDrawer} />
      <aside className="animate-slide-in absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-line bg-panel shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-xl font-semibold">
            Your cart <span className="text-zinc-500">({count})</span>
          </h2>
          <button onClick={closeCartDrawer} className="rounded-full p-2 hover:bg-white/5" aria-label="Close cart">
            <Close />
          </button>
        </div>

        {addedItem && (
          <div className="mx-6 mt-4 flex items-center gap-2 rounded-xl bg-volt/10 px-4 py-3 text-sm text-volt">
            <Check /> Added {addedItem.product.name}
          </div>
        )}

        {items.length > 0 && (
          <div className="px-6 pt-4">
            <div className="flex items-center gap-2 text-sm text-zinc-300">
              <Truck className="h-4 w-4 text-volt" />
              {subtotal >= FREE_SHIP ? (
                <span>You&apos;ve unlocked <b className="text-volt">free shipping</b></span>
              ) : (
                <span>
                  Add <b className="text-white">{money(FREE_SHIP - subtotal)}</b> for free shipping
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-volt transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-zinc-400">
              <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
                <BagIcon className="h-7 w-7" />
              </span>
              Your cart is empty.
              <Link href="/shop" onClick={closeCartDrawer} className="btn-volt mt-5 px-5 py-2.5 text-sm">
                Start shopping
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ id, qty, product: p }) => (
                <li key={id} className="flex gap-4">
                  <Link
                    href={`/product/${p.slug}`}
                    onClick={closeCartDrawer}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-panel-2"
                  >
                    <Image src={p.images[0]} alt={p.name} fill sizes="80px" className="object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link href={`/product/${p.slug}`} onClick={closeCartDrawer} className="line-clamp-2 text-sm font-medium hover:text-volt">
                      {p.name}
                    </Link>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-full border border-line text-sm">
                        <button className="px-2.5 py-0.5 text-zinc-400 hover:text-white" onClick={() => setQty(id, qty - 1, p.stock)}>
                          −
                        </button>
                        <span className="w-5 text-center">{qty}</span>
                        <button
                          className="px-2.5 py-0.5 text-zinc-400 hover:text-white disabled:opacity-30"
                          disabled={qty >= p.stock}
                          onClick={() => setQty(id, qty + 1, p.stock)}
                        >
                          +
                        </button>
                      </div>
                      <span className="font-semibold">{money(p.price * qty)}</span>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(id)} className="self-start text-zinc-500 hover:text-rose-400" aria-label="Remove">
                    <Close className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-zinc-400">Subtotal</span>
              <span className="font-display text-2xl font-semibold">{money(subtotal)}</span>
            </div>
            <Link href="/checkout" onClick={closeCartDrawer} className="btn-volt w-full py-3.5">
              Checkout
            </Link>
            <Link href="/cart" onClick={closeCartDrawer} className="mt-2 block text-center text-sm text-zinc-400 hover:text-white">
              View full cart
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
