"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { clearCart, useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import Summary from "@/components/OrderSummary";
import { ArrowRight, Check, Shield } from "@/components/Icons";

const SHIPPING_OPTIONS = [
  { id: "standard", label: "Standard", eta: "3–5 business days", extra: 0 },
  { id: "express", label: "Express", eta: "1–2 business days", extra: 14.99 },
];
const PAYMENTS = ["Card on delivery", "Bank transfer", "PayPal"];

export default function CheckoutPage() {
  const cart = useCart();
  const [ship, setShip] = useState("standard");
  const [pay, setPay] = useState(PAYMENTS[0]);
  const [order, setOrder] = useState<{ number: string; total: number; email: string } | null>(null);

  if (order) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-28 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-volt text-ink shadow-[0_0_60px_-10px] shadow-volt">
          <Check className="h-9 w-9" />
        </span>
        <h1 className="mt-8 font-display text-4xl font-bold">Order confirmed!</h1>
        <p className="mt-3 text-zinc-300">
          Order <span className="font-mono text-volt">{order.number}</span> · {money(order.total)}
        </p>
        <p className="mt-1 text-zinc-400">A confirmation would be sent to {order.email}.</p>
        <p className="mt-4 rounded-full border border-line px-4 py-1.5 text-xs text-zinc-500">
          Demo store — no payment was taken and nothing will ship.
        </p>
        <Link href="/shop" className="btn-volt mt-8 px-7 py-3.5">
          Keep shopping <ArrowRight />
        </Link>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-28 text-center">
        <h1 className="font-display text-3xl font-bold">Nothing to check out</h1>
        <Link href="/shop" className="btn-volt mt-6 px-6 py-3">
          Browse products
        </Link>
      </div>
    );
  }

  const extra = SHIPPING_OPTIONS.find((o) => o.id === ship)!.extra;
  const total = cart.total + extra;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-bold">Checkout</h1>
        <ol className="flex items-center gap-2 text-sm">
          {["Cart", "Details", "Confirmation"].map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                  i < 1 ? "bg-volt text-ink" : i === 1 ? "border-2 border-volt text-volt" : "border border-line text-zinc-500"
                }`}
              >
                {i < 1 ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span className={i === 1 ? "text-white" : "text-zinc-500"}>{s}</span>
              {i < 2 && <span className="mx-1 h-px w-6 bg-line-strong" />}
            </li>
          ))}
        </ol>
      </div>
      <form
        className="grid gap-8 lg:grid-cols-[1fr_400px]"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          setOrder({ number: `VF-${Date.now().toString().slice(-8)}`, total, email: String(data.get("email")) });
          clearCart();
          window.scrollTo(0, 0);
        }}
      >
        <div className="space-y-5">
          <Fieldset n={1} title="Contact">
            <Input name="email" label="Email" type="email" placeholder="you@example.com" className="sm:col-span-2" />
            <Input name="phone" label="Phone (optional)" type="tel" required={false} className="sm:col-span-2" />
          </Fieldset>

          <Fieldset n={2} title="Shipping address">
            <Input name="first" label="First name" />
            <Input name="last" label="Last name" />
            <Input name="address" label="Street address" className="sm:col-span-2" />
            <Input name="city" label="City" />
            <Input name="zip" label="ZIP / Postal code" />
            <Input name="country" label="Country" defaultValue="United States" className="sm:col-span-2" />
          </Fieldset>

          <Fieldset n={3} title="Delivery">
            {SHIPPING_OPTIONS.map((o) => (
              <Choice key={o.id} active={ship === o.id} onSelect={() => setShip(o.id)} name="ship">
                <span className="flex-1">
                  <span className="block font-medium">{o.label}</span>
                  <span className="text-xs text-zinc-400">{o.eta}</span>
                </span>
                <span className="text-sm">{cart.shipping + o.extra ? money(cart.shipping + o.extra) : <span className="text-volt">Free</span>}</span>
              </Choice>
            ))}
          </Fieldset>

          <Fieldset n={4} title="Payment">
            <p className="text-sm text-zinc-400 sm:col-span-2">
              Demo store: pick a method — no payment details are collected and nothing is charged.
            </p>
            {PAYMENTS.map((m) => (
              <Choice key={m} active={pay === m} onSelect={() => setPay(m)} name="payment">
                <span className="flex-1 font-medium">{m}</span>
              </Choice>
            ))}
          </Fieldset>
        </div>

        <Summary subtotal={cart.subtotal} shipping={cart.shipping + extra} tax={cart.tax} total={total}>
          <ul className="mt-5 max-h-72 space-y-3 overflow-y-auto border-t border-line pt-5">
            {cart.items.map(({ id, qty, product }) => (
              <li key={id} className="flex items-center gap-3 text-sm">
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                  <Image src={product.images[0]} alt="" fill sizes="48px" className="object-cover" />
                  <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-volt px-1 text-[10px] font-bold text-ink">
                    {qty}
                  </span>
                </span>
                <span className="line-clamp-2 flex-1 text-zinc-300">{product.name}</span>
                <span className="font-medium">{money(qty * product.price)}</span>
              </li>
            ))}
          </ul>
          <button className="btn-volt mt-6 w-full py-4">Place order · {money(total)}</button>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-500">
            <Shield className="h-4 w-4" /> Your details stay in this browser
          </div>
        </Summary>
      </form>
    </div>
  );
}

function Fieldset({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="card p-6">
      <legend className="sr-only">{title}</legend>
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-bold">{n}</span>
        <h2 className="font-display text-lg font-semibold">{title}</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Choice({ active, onSelect, name, children }: { active: boolean; onSelect: () => void; name: string; children: React.ReactNode }) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition sm:col-span-2 ${
        active ? "border-volt bg-volt/[0.06]" : "border-line hover:border-line-strong"
      }`}
    >
      <input type="radio" name={name} checked={active} onChange={onSelect} className="sr-only" />
      <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${active ? "border-volt" : "border-white/25"}`}>
        {active && <span className="h-2.5 w-2.5 rounded-full bg-volt" />}
      </span>
      {children}
    </label>
  );
}

function Input({
  label,
  className = "",
  required = true,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className={`block text-sm ${className}`}>
      <span className="text-zinc-400">{label}</span>
      <input
        {...props}
        required={required}
        className="mt-1.5 w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 outline-none transition placeholder:text-zinc-600 focus:border-volt/60 focus:bg-white/[0.05]"
      />
    </label>
  );
}
