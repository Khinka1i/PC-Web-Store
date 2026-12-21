"use client";

import { useSyncExternalStore } from "react";
import type { Product } from "./types";
import { useProducts } from "@/components/ProductsProvider";

export interface CartLine {
  id: string;
  qty: number;
}

const KEY = "voltforge-cart";
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
let lines: CartLine[] | null = null;

function read(): CartLine[] {
  if (lines === null) {
    try {
      lines = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    } catch {
      lines = [];
    }
  }
  return lines!;
}

function write(next: CartLine[]) {
  lines = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      lines = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** `max` is the product's stock: the cart never holds more than that. */
export function addToCart(id: string, qty: number, max: number) {
  const cur = read();
  const existing = cur.find((l) => l.id === id);
  write(
    existing
      ? cur.map((l) => (l.id === id ? { ...l, qty: Math.min(max, l.qty + qty) } : l))
      : [...cur, { id, qty: Math.min(max, qty) }],
  );
}

export function setQty(id: string, qty: number, max: number) {
  if (qty <= 0) return removeFromCart(id);
  write(read().map((l) => (l.id === id ? { ...l, qty: Math.min(max, qty) } : l)));
}

export function removeFromCart(id: string) {
  write(read().filter((l) => l.id !== id));
}

export function clearCart() {
  write([]);
}

export interface CartItem extends CartLine {
  product: Product;
}

export function useCart() {
  const products = useProducts();
  const raw = useSyncExternalStore(subscribe, read, () => EMPTY);
  const items: CartItem[] = raw
    .map((l) => ({ ...l, product: products.find((p) => p.id === l.id)! }))
    .filter((l) => l.product);
  const count = items.reduce((n, l) => n + l.qty, 0);
  const subtotal = items.reduce((n, l) => n + l.qty * l.product.price, 0);
  const shipping = subtotal === 0 || subtotal >= 99 ? 0 : 9.99;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  return { items, count, subtotal, shipping, tax, total: subtotal + shipping + tax };
}
