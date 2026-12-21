import Link from "next/link";
import Image from "next/image";
import Form from "next/form";
import { Suspense } from "react";
import { CATEGORIES, GROUPS } from "@/lib/catalog";
import { discountPct } from "@/lib/format";
import type { Product } from "@/lib/types";
import { HERO, categoryImage } from "@/lib/images";
import CartButton from "./CartButton";
import UserMenu, { SignInLink } from "./UserMenu";
import { ArrowRight, Bolt, Chevron, SearchIcon } from "./Icons";

const GROUP_IMAGE = { components: HERO.components, prebuilt: HERO.prebuilt, accessories: HERO.accessories };

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-volt text-ink shadow-[0_0_24px_-4px] shadow-volt/60">
        <Bolt className="h-5 w-5" />
      </span>
      <span className="font-display text-xl font-bold">
        Volt<span className="text-volt">Forge</span>
      </span>
    </Link>
  );
}

export default function Header({ products }: { products: Product[] }) {
  const maxDiscount = Math.max(0, ...products.filter((p) => p.stock > 0).map((p) => discountPct(p.price, p.oldPrice)));
  return (
    <>
      <div className="relative z-50 bg-volt text-ink">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-semibold sm:text-sm">
          <Bolt className="h-3.5 w-3.5" />
          {maxDiscount > 0 ? `Sale: up to ${maxDiscount}% off selected products. ` : ""}Free shipping on orders over $99.
          {maxDiscount > 0 && (
            <Link href="/shop?sale=1" className="hidden underline underline-offset-2 sm:inline">
              Shop deals
            </Link>
          )}
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-ink/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3.5">
          <Logo />
          <nav className="hidden items-center gap-1 text-sm lg:flex">
            {GROUPS.map((g) => (
              <div key={g.id} className="group">
                <Link
                  href={`/shop?group=${g.id}`}
                  className="flex items-center gap-1 rounded-full px-3.5 py-2 text-zinc-300 transition group-hover:bg-white/5 group-hover:text-white"
                >
                  {g.name}
                  <Chevron className="h-3.5 w-3.5 transition group-hover:rotate-180" />
                </Link>
                {/* Mega menu */}
                <div className="invisible absolute inset-x-0 top-full translate-y-2 border-b border-line bg-ink/95 opacity-0 backdrop-blur-xl transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="mx-auto grid max-w-7xl grid-cols-[1fr_320px] gap-8 px-4 py-8">
                    <div className="grid grid-cols-4 gap-3">
                      {CATEGORIES.filter((c) => c.group === g.id).map((c) => (
                        <Link
                          key={c.id}
                          href={`/shop?cat=${c.id}`}
                          className="group/tile flex items-center gap-3 rounded-2xl border border-transparent p-2 transition hover:border-line hover:bg-white/[0.03]"
                        >
                          <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-panel">
                            <Image src={categoryImage(c.id)} alt="" fill sizes="56px" className="object-cover transition duration-500 group-hover/tile:scale-110" />
                          </span>
                          <span>
                            <span className="block font-medium text-white">{c.name}</span>
                            <span className="text-xs text-zinc-500">
                              {products.filter((p) => p.category === c.id).length} products
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <Link href={`/shop?group=${g.id}`} className="group/promo relative h-44 overflow-hidden rounded-2xl">
                      <Image src={GROUP_IMAGE[g.id]} alt="" fill sizes="320px" className="object-cover transition duration-700 group-hover/promo:scale-105" />
                      <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                      <span className="absolute bottom-4 left-4 right-4">
                        <span className="block font-display text-lg font-semibold">{g.name}</span>
                        <span className="flex items-center gap-1 text-sm text-volt">
                          Shop all <ArrowRight />
                        </span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
            {maxDiscount > 0 && (
              <Link href="/shop?sale=1" className="rounded-full px-3.5 py-2 font-medium text-volt hover:bg-volt/10">
                Deals
              </Link>
            )}
          </nav>

          <Form action="/shop" className="relative ml-auto hidden flex-1 md:block lg:max-w-xs">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              name="q"
              placeholder="Search products…"
              className="w-full rounded-full border border-line bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-zinc-500 focus:border-volt/50 focus:bg-white/[0.06]"
            />
          </Form>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <Suspense fallback={<SignInLink />}>
              <UserMenu />
            </Suspense>
            <CartButton />
          </div>
        </div>
        {/* Mobile nav */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3 text-sm lg:hidden">
          <Form action="/shop" className="relative min-w-40 flex-1 md:hidden">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input name="q" placeholder="Search…" className="w-full rounded-full border border-line bg-white/[0.04] py-1.5 pl-9 pr-3 outline-none" />
          </Form>
          {GROUPS.map((g) => (
            <Link key={g.id} href={`/shop?group=${g.id}`} className="whitespace-nowrap rounded-full border border-line px-3 py-1.5 text-zinc-300">
              {g.name}
            </Link>
          ))}
          {maxDiscount > 0 && (
            <Link href="/shop?sale=1" className="whitespace-nowrap rounded-full border border-volt/40 px-3 py-1.5 text-volt">
              Deals
            </Link>
          )}
        </div>
      </header>
    </>
  );
}
