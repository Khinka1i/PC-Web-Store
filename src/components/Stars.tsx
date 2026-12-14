export default function Stars({ rating, reviews, size = "sm" }: { rating: number; reviews?: number; size?: "sm" | "md" }) {
  return (
    <div className={`flex items-center gap-1.5 ${size === "md" ? "text-sm" : "text-xs"} text-zinc-400`}>
      <div className="relative leading-none tracking-tight text-white/15" aria-label={`${rating} out of 5`}>
        ★★★★★
        <div className="absolute inset-0 overflow-hidden text-amber-300" style={{ width: `${(rating / 5) * 100}%` }}>
          ★★★★★
        </div>
      </div>
      <span className="font-medium text-zinc-200">{rating.toFixed(1)}</span>
      {reviews !== undefined && <span className="text-zinc-500">({reviews.toLocaleString("en-US")})</span>}
    </div>
  );
}
