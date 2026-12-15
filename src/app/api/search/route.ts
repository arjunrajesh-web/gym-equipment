import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { site } from "@/config/site";

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 60);
  if (q.length < 2) return NextResponse.json([]);
  const products = await db.product.findMany({
    where: {
      active: true,
      OR: [
        { name: { contains: q } },
        { modelCode: { contains: q.toUpperCase() } },
        { brand: { contains: q } },
        { tagline: { contains: q } },
        { category: { name: { contains: q } } },
      ],
    },
    take: 9,
    orderBy: { popularity: "desc" },
    select: {
      slug: true,
      name: true,
      modelCode: true,
      price: true,
      category: { select: { name: true } },
      images: { take: 1, orderBy: { position: "asc" }, select: { url: true } },
    },
  });
  return NextResponse.json(
    products.map((p) => ({
      slug: p.slug,
      name: p.name,
      modelCode: p.modelCode,
      price: site.enquiryMode ? null : p.price,
      category: p.category.name,
      image: p.images[0]?.url ?? null,
    })),
  );
}
