"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";

export default function ProductTabs({ tabs }: { tabs: { label: string; products: Product[] }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="mb-6 inline-flex rounded-full border border-line bg-white/[0.03] p-1">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              active === i ? "bg-white text-ink" : "text-zinc-400 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={active} className="grid animate-fade-up grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tabs[active].products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
