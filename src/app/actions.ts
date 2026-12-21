"use server";

import { redirect } from "next/navigation";
import { MongoServerError } from "mongodb";
import { db } from "@/lib/db";
import { createSession, deleteSession, hashPassword, verifyPassword } from "@/lib/auth";

export type AuthState = { error?: string; email?: string; name?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Compared against when the email is unknown, so a missing account takes as long as a wrong password.
const DUMMY_HASH = "00000000000000000000000000000000:" + "0".repeat(128);

function read(form: FormData) {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  return { name: get("name"), email: get("email").toLowerCase(), password: String(form.get("password") ?? "") };
}

export async function signUp(_: AuthState, form: FormData): Promise<AuthState> {
  const { name, email, password } = read(form);
  const back = { name, email };
  if (!name || name.length > 60) return { ...back, error: "Enter your name (up to 60 characters)." };
  if (!EMAIL.test(email) || email.length > 254) return { ...back, error: "Enter a valid email address." };
  if (password.length < 8 || password.length > 128) return { ...back, error: "Use a password of 8 to 128 characters." };

  const users = (await db()).collection("users");
  try {
    const { insertedId } = await users.insertOne({ name, email, passwordHash: await hashPassword(password), createdAt: new Date() });
    await createSession(insertedId);
  } catch (e) {
    if (e instanceof MongoServerError && e.code === 11000) return { ...back, error: "An account with this email already exists. Sign in instead." };
    throw e;
  }
  redirect("/");
}

export async function signIn(_: AuthState, form: FormData): Promise<AuthState> {
  const { email, password } = read(form);
  const user = await (await db()).collection("users").findOne({ email });
  const ok = await verifyPassword(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !ok) return { email, error: "Email or password is incorrect." };
  await createSession(user._id);
  redirect("/");
}

export async function signOut() {
  await deleteSession();
  redirect("/");
}
