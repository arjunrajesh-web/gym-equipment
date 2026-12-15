import Image from "next/image";
import Link from "next/link";
import type { ProductCardData } from "@/lib/catalog";
import { Price } from "@/components/ui/misc";
import { cn } from "@/lib/utils";
import { site } from "@/config/site";
import { ArrowCircle } from "@/components/ui/arrow";

export function ProductCard({ product, priority, className }: { product: ProductCardData; priority?: boolean; className?: string }) {
  const [primary, secondary] = product.images;
  const soldOut = product.stock <= 0;
  const lowStock = !soldOut && product.stock <= 5;

  return (
    <Link
      href={`/product/${product.slug}`}
      className={cn(
        "group/card flex flex-col rounded-[var(--radius-card)] border border-line bg-surface p-2.5 transition-[border-color,box-shadow] duration-500 hover:border-accent/60 hover:shadow-[0_18px_40px_-24px_rgba(255,0,42,0.35)]",
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-stone">
        {primary && (
          <Image
            src={primary.url}
            alt={primary.alt}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 90vw"
            className={cn(
              "object-cover transition-[transform,opacity] duration-[1.2s] ease-[var(--ease-soft)] group-hover/card:scale-[1.04]",
              secondary && "group-hover/card:opacity-0",
            )}
          />
        )}
        {secondary && (
          <Image
            src={secondary.url}
            alt=""
            fill
            sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 90vw"
            className="object-cover opacity-0 transition-[transform,opacity] duration-[1.2s] ease-[var(--ease-soft)] group-hover/card:scale-[1.04] group-hover/card:opacity-100"
          />
        )}
        <div className="absolute left-3 top-3 flex gap-1.5">
          {product.isNew && <span className="rounded-full bg-accent-deep px-2.5 py-1 text-[10.5px] font-medium text-white">New</span>}
          {soldOut && <span className="rounded-full bg-white px-2.5 py-1 text-[10.5px] font-medium text-black">Sold out</span>}
          {lowStock && <span className="rounded-full bg-black/75 px-2.5 py-1 text-[10.5px] font-medium text-white backdrop-blur">Only {product.stock} left</span>}
        </div>
      </div>
      <div className="flex items-end justify-between gap-4 px-1.5 pt-4 pb-1.5">
        <div className="min-w-0 space-y-1">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent">{product.brand}</p>
          <p className="line-clamp-2 text-[13px] leading-snug sm:text-[13.5px]">
            <span className="text-subtle">{product.modelCode}</span>
            <span className="text-mute"> · </span>
            {product.name}
          </p>
          {site.enquiryMode ? (
            <p className="text-[12.5px] text-subtle transition-colors group-hover/card:text-ink">Price on request · Enquire</p>
          ) : (
            <Price amount={product.price} compareAt={product.compareAtPrice} className="text-[13px] text-ink-soft" />
          )}
        </div>
        <ArrowCircle className="mb-0.5 group-hover/card:border-accent-deep group-hover/card:bg-accent-deep group-hover/card:text-white group-hover/card:[&>svg]:rotate-45" />
      </div>
    </Link>
  );
}

export function ProductGrid({
  products,
  priorityCount = 0,
  columns = 3,
  className,
}: {
  products: ProductCardData[];
  priorityCount?: number;
  columns?: 3 | 4;
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-2 gap-2.5 sm:gap-4", columns === 4 ? "lg:grid-cols-4 2xl:grid-cols-5" : "lg:grid-cols-3 2xl:grid-cols-4", className)}>
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} priority={i < priorityCount} />
      ))}
    </div>
  );
}
