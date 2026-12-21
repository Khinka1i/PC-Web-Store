import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db";
import type { Product } from "./types";

/** All products, cached on the server. Edits made in MongoDB show up within the cache lifetime. */
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheTag("products");
  cacheLife("hours");
  const docs = await (await db()).collection("products").find({}, { projection: { _id: 0 } }).toArray();
  return docs.map(({ createdAt, ...p }) => ({ ...p, added: new Date(createdAt).toISOString() }) as unknown as Product);
}

export async function getProduct(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug);
}
