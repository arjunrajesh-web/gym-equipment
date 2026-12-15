import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getCategories } from "@/lib/catalog";
import { pickParams } from "@/lib/url";
import { Listing } from "@/components/product/listing";
import { TwoTone, Eyebrow } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "All equipment",
  description: "Toorx treadmills, exercise bikes, indoor cycles, ellipticals, rowers, multi-gyms, benches and weights.",
};

export default async function ShopPage({ searchParams }: PageProps<"/shop">) {
  const params = pickParams(await searchParams, ["use", "price", "sort", "focus", "q", "stock", "limit"]);
  const [categories, focus] = await Promise.all([
    getCategories(),
    params.focus ? db.focus.findUnique({ where: { slug: params.focus } }) : null,
  ]);

  return (
    <div className="container-x py-12 sm:py-16">
      <header className="mb-12 grid gap-6 border-b border-line pb-10 lg:grid-cols-2 lg:items-end">
        <div className="space-y-4">
          <Eyebrow>{focus ? "Training focus" : params.q ? "Search" : "The collection"}</Eyebrow>
          <TwoTone
            as="h1"
            lead={focus ? focus.name : params.q ? `Results for “${params.q}”` : "All equipment,"}
            rest={focus ? undefined : params.q ? undefined : "by Toorx."}
          />
        </div>
        <p className="max-w-md text-subtle lg:justify-self-end">
          {focus?.description ??
            "The full Toorx range — from compact home cardio to commercial-grade strength — delivered and installed by UNI sports."}
        </p>
      </header>
      <Listing
        pathname="/shop"
        params={params}
        query={{
          use: params.use,
          price: params.price,
          sort: params.sort,
          focus: params.focus,
          q: params.q,
          inStock: !!params.stock,
        }}
        focusName={focus?.name}
        categories={categories.map((c) => ({ slug: c.slug, name: c.name }))}
      />
    </div>
  );
}
