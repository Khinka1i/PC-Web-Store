import "server-only";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { io } from "next/cache";
import { ObjectId } from "mongodb";
import { db } from "./db";

const scryptAsync = promisify(scrypt) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;
const COOKIE = "session";
const SESSION_DAYS = 30;

export type User = { id: string; name: string; email: string };

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  return `${salt.toString("hex")}:${(await scryptAsync(password, salt, 64)).toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  const actual = await scryptAsync(password, Buffer.from(salt, "hex"), 64);
  return timingSafeEqual(actual, Buffer.from(hash, "hex"));
}

// Only a hash of the token is stored, so a leaked sessions collection can't be used to sign in.
const tokenHash = (token: string) => createHash("sha256").update(token).digest("hex");

export async function createSession(userId: ObjectId) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86400_000);
  await (await db()).collection("sessions").insertOne({ _id: tokenHash(token) as never, userId, expiresAt });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function deleteSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await (await db()).collection("sessions").deleteOne({ _id: tokenHash(token) as never });
  jar.delete(COOKIE);
}

/** The signed-in user, or null. Reads the request cookie, so call it inside a <Suspense> boundary. */
export async function getCurrentUser(): Promise<User | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  await io(); // the expiry check below reads the clock, which must happen per request
  const database = await db();
  const session = await database
    .collection("sessions")
    .findOne({ _id: tokenHash(token) as never, expiresAt: { $gt: new Date() } });
  if (!session) return null;
  const user = await database.collection("users").findOne({ _id: session.userId });
  return user ? { id: user._id.toString(), name: user.name, email: user.email } : null;
}
