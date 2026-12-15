import Link from "next/link";
import { X } from "lucide-react";
import { PRICE_RANGES, SORTS } from "@/lib/catalog";
import { withParams, type Params } from "@/lib/url";
import { cn } from "@/lib/utils";
import { SortSelect } from "./sort-select";
import { SORT_OPTIONS } from "./sort-options";
import { site } from "@/config/site";

const useChips = [
  { value: undefined, label: "All" },
  { value: "new", label: "New" },
  { value: "home", label: "Home use" },
  { value: "studio", label: "Commercial" },
];

export function Chip({ href, active, children }: { href: string; active?: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[12px] transition-colors duration-300",
        active ? "border-accent-deep bg-accent-deep text-white" : "border-line-strong text-ink-soft hover:border-accent hover:text-ink",
      )}
    >
      {children}
    </Link>
  );
}

export function FilterBar({
  pathname,
  params,
  total,
  focusName,
  categories,
}: {
  pathname: string;
  params: Params;
  total: number;
  focusName?: string;
  categories?: { slug: string; name: string }[];
}) {
  const base = { ...params, limit: undefined };
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="no-scrollbar -mx-5 flex items-center gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          {useChips.map((c) => (
            <Chip key={c.label} href={withParams(pathname, base, { use: c.value })} active={params.use === c.value}>
              {c.label}
            </Chip>
          ))}
          {!site.enquiryMode && <span aria-hidden className="mx-1 h-5 w-px shrink-0 bg-line-strong" />}
          {!site.enquiryMode &&
            Object.entries(PRICE_RANGES).map(([key, r]) => (
            <Chip
              key={key}
              href={withParams(pathname, base, { price: params.price === key ? undefined : key })}
              active={params.price === key}
            >
              {r.label}
            </Chip>
            ))}
        </div>
        <div className="flex items-center justify-between gap-6 md:justify-end">
          <p className="text-[12px] text-subtle tabular-nums">
            {total} product{total === 1 ? "" : "s"}
          </p>
          <SortSelect value={params.sort && SORT_OPTIONS.some((o) => o.value === params.sort) && params.sort in SORTS ? params.sort : "newest"} />
        </div>
      </div>

      {(categories || focusName || params.q || params.stock) && (
        <div className="no-scrollbar -mx-5 flex items-center gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          {params.q && (
            <Chip href={withParams(pathname, base, { q: undefined })} active>
              “{params.q}” <X className="size-3" />
            </Chip>
          )}
          {focusName && (
            <Chip href={withParams(pathname, base, { focus: undefined })} active>
              {focusName} <X className="size-3" />
            </Chip>
          )}
          <Chip href={withParams(pathname, base, { stock: params.stock ? undefined : "1" })} active={!!params.stock}>
            In stock
          </Chip>
          {categories?.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="inline-flex h-8 shrink-0 items-center rounded-full px-3 text-[12px] text-subtle transition-colors hover:text-ink"
            >
              {c.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
