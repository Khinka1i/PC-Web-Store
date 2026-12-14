"use client";

import { useCart } from "@/lib/cart";
import { openCartDrawer } from "@/lib/ui";
import { BagIcon } from "./Icons";

export default function CartButton() {
  const { count } = useCart();
  return (
    <button
      onClick={() => openCartDrawer()}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/[0.04] transition hover:border-volt/50"
      aria-label={`Cart, ${count} items`}
    >
      <BagIcon />
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-volt px-1 text-[11px] font-bold text-ink">
          {count}
        </span>
      )}
    </button>
  );
}
