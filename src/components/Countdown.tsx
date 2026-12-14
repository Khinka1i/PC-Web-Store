"use client";

import { useSyncExternalStore } from "react";

let now = 0;
function subscribe(cb: () => void) {
  now = Date.now();
  const t = setInterval(() => {
    now = Date.now();
    cb();
  }, 1000);
  return () => clearInterval(t);
}

/** Counts down to local midnight. Renders placeholders on the server. */
export default function Countdown({ compact }: { compact?: boolean }) {
  const t = useSyncExternalStore(subscribe, () => now, () => 0);
  let parts = ["--", "--", "--"];
  if (t) {
    const end = new Date(t);
    end.setHours(24, 0, 0, 0);
    const s = Math.max(0, Math.floor((end.getTime() - t) / 1000));
    parts = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, "0"));
  }
  const labels = ["hrs", "min", "sec"];
  if (compact) return <span className="font-mono tabular-nums">{parts.join(":")}</span>;
  return (
    <div className="flex gap-2">
      {parts.map((v, i) => (
        <div key={i} className="min-w-14 rounded-xl border border-line bg-white/[0.04] px-2 py-1.5 text-center">
          <div className="font-mono text-xl font-semibold tabular-nums text-white">{v}</div>
          <div className="text-[10px] uppercase tracking-wider text-zinc-500">{labels[i]}</div>
        </div>
      ))}
    </div>
  );
}
