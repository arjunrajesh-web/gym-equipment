import { GridSkeleton } from "@/components/product/grid-skeleton";

export default function Loading() {
  return (
    <>
      <div>
        <div className="h-[46svh] min-h-[340px] animate-pulse bg-stone" />
      </div>
      <div className="container-x py-14">
        <GridSkeleton />
      </div>
    </>
  );
}
