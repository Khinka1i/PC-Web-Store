import { Suspense } from "react";
import type { Metadata } from "next";
import Shop from "@/components/Shop";

export const metadata: Metadata = { title: "Shop — VoltForge" };

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl animate-pulse px-4 pt-6">
          <div className="h-48 rounded-[2rem] bg-panel" />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-80 rounded-[1.25rem] bg-panel" />
            ))}
          </div>
        </div>
      }
    >
      <Shop />
    </Suspense>
  );
}
