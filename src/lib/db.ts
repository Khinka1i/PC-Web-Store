import "server-only";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is missing. Add it to .env.local.");

// One client per server process; dev hot reloads would otherwise open a new pool each time.
const cache = globalThis as unknown as { mongo?: Promise<MongoClient> };

export async function db() {
  cache.mongo ??= new MongoClient(uri!).connect();
  return (await cache.mongo).db(process.env.MONGODB_DB);
}
