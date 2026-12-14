"use client";

import { useSyncExternalStore } from "react";

/** Tiny global store for the slide-out cart drawer. */
let open = false;
let lastAdded: string | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function openCartDrawer(addedId?: string) {
  open = true;
  lastAdded = addedId ?? null;
  emit();
}
export function closeCartDrawer() {
  open = false;
  emit();
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export function useCartDrawer() {
  const isOpen = useSyncExternalStore(subscribe, () => open, () => false);
  const added = useSyncExternalStore(subscribe, () => lastAdded, () => null);
  return { isOpen, added };
}
