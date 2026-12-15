import "server-only";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { parseJson } from "@/lib/utils";
import { site } from "@/config/site";

export const cardSelect = {
  id: true,
  slug: true,
  modelCode: true,
  brand: true,
  name: true,
  tagline: true,
  price: true,
  compareAtPrice: true,
  stock: true,
  useType: true,
  isNew: true,
  images: { orderBy: { position: "asc" }, take: 2, select: { url: true, alt: true } },
} satisfies Prisma.ProductSelect;

export type ProductCardData = Prisma.ProductGetPayload<{ select: typeof cardSelect }>;

export const SORTS = {
  newest: { label: "Newest", orderBy: [{ isNew: "desc" }, { createdAt: "desc" }] },
  popular: { label: "Most popular", orderBy: [{ popularity: "desc" }] },
  "price-asc": { label: "Price, low to high", orderBy: [{ price: "asc" }] },
  "price-desc": { label: "Price, high to low", orderBy: [{ price: "desc" }] },
} as const satisfies Record<string, { label: string; orderBy: Prisma.ProductOrderByWithRelationInput[] }>;
export type SortKey = keyof typeof SORTS;

export const PRICE_RANGES = {
  "under-500": { label: "Under $500", min: 0, max: 50000 },
  "500-2000": { label: "$500 – $2,000", min: 50000, max: 200000 },
  "2000-5000": { label: "$2,000 – $5,000", min: 200000, max: 500000 },
  "over-5000": { label: "$5,000+", min: 500000, max: undefined },
} as const;
export type PriceKey = keyof typeof PRICE_RANGES;

export type ProductQuery = {
  category?: string;
  focus?: string;
  use?: string; // home | studio | new
  price?: string;
  sort?: string;
  inStock?: boolean;
  q?: string;
  limit?: number;
};

export async function getProducts(query: ProductQuery) {
  const where: Prisma.ProductWhereInput = { active: true };
  if (query.category) where.category = { slug: query.category };
  if (query.focus) where.focuses = { some: { slug: query.focus } };
  if (query.use === "home") where.useType = { in: ["HOME", "BOTH"] };
  if (query.use === "studio") where.useType = { in: ["STUDIO", "BOTH"] };
  if (query.use === "new") where.isNew = true;
  if (query.inStock) where.stock = { gt: 0 };
  // In enquiry mode, price filters/sorts are ignored so prices can't be inferred from results.
  if (!site.enquiryMode && query.price && query.price in PRICE_RANGES) {
    const range = PRICE_RANGES[query.price as PriceKey];
    where.price = { gte: range.min, ...(range.max ? { lt: range.max } : {}) };
  }
  if (query.q) {
    const q = query.q.trim().slice(0, 80);
    where.OR = [
      { name: { contains: q } },
      { modelCode: { contains: q.toUpperCase() } },
      { brand: { contains: q } },
      { tagline: { contains: q } },
      { category: { name: { contains: q } } },
    ];
  }
  const priceSort = query.sort === "price-asc" || query.sort === "price-desc";
  const sort = (query.sort && query.sort in SORTS && !(site.enquiryMode && priceSort) ? query.sort : "newest") as SortKey;

  const [items, total] = await Promise.all([
    db.product.findMany({
      where,
      orderBy: [...SORTS[sort].orderBy, { id: "asc" }],
      take: Math.min(query.limit ?? 12, 96),
      select: cardSelect,
    }),
    db.product.count({ where }),
  ]);
  return { items, total };
}

export async function getProductBySlug(slug: string) {
  const product = await db.product.findFirst({
    where: { slug, active: true },
    include: {
      category: true,
      focuses: true,
      images: { orderBy: { position: "asc" } },
      reviews: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!product) return null;
  return {
    ...product,
    highlights: parseJson<string[]>(product.highlights, []),
    specs: parseJson<[string, string][]>(product.specs, []),
  };
}

export async function getRelatedProducts(productId: string, categoryId: string, limit = 4) {
  const sameCategory = await db.product.findMany({
    where: { categoryId, active: true, id: { not: productId } },
    orderBy: { popularity: "desc" },
    take: limit,
    select: cardSelect,
  });
  if (sameCategory.length >= limit) return sameCategory;
  const more = await db.product.findMany({
    where: { active: true, id: { notIn: [productId, ...sameCategory.map((p) => p.id)] } },
    orderBy: { popularity: "desc" },
    take: limit - sameCategory.length,
    select: cardSelect,
  });
  return [...sameCategory, ...more];
}

export function getCategories() {
  return db.category.findMany({
    orderBy: { position: "asc" },
    include: { _count: { select: { products: { where: { active: true } } } } },
  });
}

export function getFocuses() {
  return db.focus.findMany({ orderBy: { position: "asc" } });
}

export function averageRating(reviews: { rating: number }[]) {
  if (reviews.length === 0) return 0;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}
