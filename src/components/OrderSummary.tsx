import { money } from "@/lib/format";

export default function Summary({
  subtotal,
  shipping,
  tax,
  total,
  children,
}: {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  children?: React.ReactNode;
}) {
  return (
    <aside className="card h-fit p-6 lg:sticky lg:top-24">
      <h2 className="mb-5 font-display text-xl font-semibold">Order summary</h2>
      <dl className="space-y-3 text-sm">
        <Row k="Subtotal" v={money(subtotal)} />
        <Row k="Shipping" v={shipping === 0 ? <span className="font-medium text-volt">Free</span> : money(shipping)} />
        <Row k="Estimated tax (8%)" v={money(tax)} />
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <dt className="font-medium">Total</dt>
          <dd className="font-display text-3xl font-bold">{money(total)}</dd>
        </div>
      </dl>
      {children}
    </aside>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex justify-between">
      <dt className="text-zinc-400">{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
