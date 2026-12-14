export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 py-6">
      <div className="mb-4 h-4 w-48 rounded bg-zinc-800" />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="aspect-[4/3] rounded-2xl bg-zinc-900" />
        <div className="space-y-4">
          <div className="h-4 w-24 rounded bg-zinc-800" />
          <div className="h-9 w-3/4 rounded bg-zinc-800" />
          <div className="h-10 w-40 rounded bg-zinc-800" />
          <div className="h-20 rounded bg-zinc-900" />
        </div>
      </div>
    </div>
  );
}
