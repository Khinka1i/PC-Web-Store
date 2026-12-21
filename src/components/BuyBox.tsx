"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addToCart } from "@/lib/cart";
import AddToCartButton from "./AddToCartButton";

export default function BuyBox({ id, stock }: { id: string; stock: number }) {
  const [qty, setQty] = useState(1);
  const router = useRouter();
  const max = Math.min(stock, 10);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex h-[52px] items-center rounded-full border border-line-strong">
        <button className="h-full px-4 text-lg text-zinc-300 hover:text-white disabled:opacity-30" disabled={qty <= 1} onClick={() => setQty(qty - 1)}>
          −
        </button>
        <span className="w-6 text-center font-medium tabular-nums">{qty}</span>
        <button className="h-full px-4 text-lg text-zinc-300 hover:text-white disabled:opacity-30" disabled={qty >= max} onClick={() => setQty(qty + 1)}>
          +
        </button>
      </div>
      <AddToCartButton id={id} qty={qty} disabled={stock === 0} variant="full" className="flex-1 whitespace-nowrap" />
      <button
        disabled={stock === 0}
        onClick={() => {
          addToCart(id, qty, stock);
          router.push("/checkout");
        }}
        className="btn-ghost w-full px-7 py-3.5 disabled:opacity-40"
      >
        Buy now
      </button>
    </div>
  );
}
