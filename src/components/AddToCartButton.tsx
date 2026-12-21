"use client";

import { addToCart } from "@/lib/cart";
import { openCartDrawer } from "@/lib/ui";
import { BagIcon } from "./Icons";
import { useProducts } from "./ProductsProvider";

export default function AddToCartButton({
  id,
  disabled,
  qty = 1,
  variant = "icon",
  className = "",
}: {
  id: string;
  disabled?: boolean;
  qty?: number;
  variant?: "icon" | "full";
  className?: string;
}) {
  const stock = useProducts().find((p) => p.id === id)?.stock ?? 0;
  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(id, qty, stock);
    openCartDrawer(id);
  };
  if (variant === "icon") {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        aria-label="Add to cart"
        className={`btn-volt h-10 w-10 shrink-0 ${className}`}
      >
        <BagIcon className="h-[18px] w-[18px]" />
      </button>
    );
  }
  return (
    <button type="button" disabled={disabled} onClick={onClick} className={`btn-volt px-7 py-3.5 ${className}`}>
      <BagIcon className="h-[18px] w-[18px]" />
      {disabled ? "Out of stock" : "Add to cart"}
    </button>
  );
}
