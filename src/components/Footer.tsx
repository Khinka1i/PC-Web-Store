import Link from "next/link";
import { CATEGORIES, GROUPS } from "@/lib/catalog";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-panel/60">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-line py-12 md:flex-row md:items-center">
          <div>
            <h3 className="font-display text-2xl font-semibold">Get drops before they sell out.</h3>
            <p className="mt-1 text-zinc-400">GPU restocks, flash deals and build guides. No spam.</p>
          </div>
          <form className="flex w-full max-w-md gap-2">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 rounded-full border border-line bg-white/[0.04] px-5 py-3 text-sm outline-none focus:border-volt/50"
            />
            <button type="button" className="btn-volt px-6 py-3 text-sm">
              Subscribe
            </button>
          </form>
        </div>
        <div className="grid gap-10 py-12 text-sm sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-zinc-400">
              Hardware for builders, gamers and creators. Every prebuilt is assembled by hand and stress-tested for 24 hours.
            </p>
          </div>
          {GROUPS.map((g) => (
            <div key={g.id}>
              <div className="mb-3 font-semibold text-white">{g.name}</div>
              <ul className="space-y-2 text-zinc-400">
                {CATEGORIES.filter((c) => c.group === g.id).map((c) => (
                  <li key={c.id}>
                    <Link href={`/shop?cat=${c.id}`} className="hover:text-volt">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2 border-t border-line py-6 text-xs text-zinc-500 sm:flex-row sm:justify-between">
          <span>© 2026 VoltForge. Demo store — no real orders are placed.</span>
          <span>
            Product photography from{" "}
            <a href="https://www.pexels.com" target="_blank" rel="noreferrer" className="underline hover:text-zinc-300">
              Pexels
            </a>
            . Photos are illustrative and may not show the exact model.
          </span>
        </div>
      </div>
    </footer>
  );
}
