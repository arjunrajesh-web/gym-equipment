import { GridSkeleton } from "@/components/product/grid-skeleton";

export default function Loading() {
  return (
    <div className="container-x py-12 sm:py-16">
      <div className="mb-12 space-y-4 border-b border-line pb-10">
        <div className="h-3 w-24 animate-pulse rounded bg-stone" />
        <div className="h-12 w-2/3 max-w-xl animate-pulse rounded-lg bg-stone" />
      </div>
      <GridSkeleton />
    </div>
  );
}
