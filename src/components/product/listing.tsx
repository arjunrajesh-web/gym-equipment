import Link from "next/link";
import { getProducts, type ProductQuery } from "@/lib/catalog";
import { withParams, type Params } from "@/lib/url";
import { ProductGrid } from "./product-card";
import { FilterBar } from "./filter-bar";
import { EmptyState } from "@/components/ui/misc";
import { buttonClasses, ButtonLink } from "@/components/ui/button";
import { Arrow } from "@/components/ui/arrow";

const PAGE = 12;

/** Shared listing used by /shop and /category/[slug]. */
export async function Listing({
  pathname,
  params,
  query,
  focusName,
  categories,
}: {
  pathname: string;
  params: Params;
  query: ProductQuery;
  focusName?: string;
  categories?: { slug: string; name: string }[];
}) {
  const limit = Math.min(Math.max(Number(params.limit) || PAGE, PAGE), 96);
  const { items, total } = await getProducts({ ...query, limit });

  return (
    <div className="space-y-8">
      <FilterBar pathname={pathname} params={params} total={total} focusName={focusName} categories={categories} />
      {items.length === 0 ? (
        <EmptyState
          title="Nothing matches those filters."
          body="Try removing a filter, or talk to a specialist about what you’re looking for."
          action={
            <ButtonLink href={pathname} variant="outline" size="sm">
              Clear filters
            </ButtonLink>
          }
        />
      ) : (
        <>
          <ProductGrid products={items} priorityCount={3} />
          <div className="flex flex-col items-center gap-3 pt-4">
            <p className="text-[12px] text-subtle tabular-nums">
              Showing {items.length} of {total}
            </p>
            {items.length < total && (
              <Link
                href={withParams(pathname, params, { limit: String(limit + PAGE) })}
                scroll={false}
                className={buttonClasses({ size: "sm" })}
              >
                Load more <Arrow direction="down" />
              </Link>
            )}
          </div>
        </>
      )}
    </div>
  );
}
