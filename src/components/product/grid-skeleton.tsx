export function GridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-4" aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="rounded-[var(--radius-card)] border border-line bg-surface p-2.5">
          <div className="aspect-[4/5] animate-pulse rounded-[10px] bg-stone" />
          <div className="space-y-2 px-1.5 pt-4 pb-1.5">
            <div className="h-3 w-2/3 animate-pulse rounded bg-stone" />
            <div className="h-3 w-1/4 animate-pulse rounded bg-stone" />
          </div>
        </div>
      ))}
    </div>
  );
}
