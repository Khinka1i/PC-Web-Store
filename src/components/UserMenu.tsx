import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { signOut } from "@/app/actions";

export function SignInLink() {
  return (
    <Link href="/sign-in" className="whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white">
      Sign in
    </Link>
  );
}

export default async function UserMenu() {
  const user = await getCurrentUser();
  if (!user) return <SignInLink />;
  return (
    <form action={signOut} className="flex items-center gap-2 text-sm">
      <span className="hidden max-w-32 truncate text-zinc-400 xl:inline" title={user.email}>
        Hi, {user.name}
      </span>
      <button className="whitespace-nowrap rounded-full border border-line px-3.5 py-2 font-medium text-zinc-300 transition hover:border-line-strong hover:text-white">
        Sign out
      </button>
    </form>
  );
}
