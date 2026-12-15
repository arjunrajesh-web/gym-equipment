export default function Loading() {
  return (
    <div className="container-x grid gap-10 pt-14 pb-20 lg:grid-cols-[1.25fr_1fr] lg:gap-16" aria-busy="true">
      <div className="aspect-[4/5] animate-pulse rounded-[var(--radius-card)] bg-stone" />
      <div className="space-y-5">
        <div className="h-6 w-40 animate-pulse rounded-full bg-stone" />
        <div className="h-12 w-3/4 animate-pulse rounded-lg bg-stone" />
        <div className="h-4 w-full animate-pulse rounded bg-stone" />
        <div className="h-40 animate-pulse rounded-[var(--radius-card)] bg-stone" />
      </div>
    </div>
  );
}
