"use client";

import { createContext, use } from "react";
import type { Product } from "@/lib/types";

const ProductsContext = createContext<Product[]>([]);

export default function ProductsProvider({ products, children }: { products: Product[]; children: React.ReactNode }) {
  return <ProductsContext value={products}>{children}</ProductsContext>;
}

export const useProducts = () => use(ProductsContext);
