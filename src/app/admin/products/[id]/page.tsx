import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { parseJson } from "@/lib/utils";
import { AdminHeader } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/product-form";
import { Arrow } from "@/components/ui/arrow";

export const metadata = { title: "Edit product" };

export default async function EditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  const [product, categories, focuses] = await Promise.all([
    db.product.findUnique({ where: { id }, include: { images: { orderBy: { position: "asc" } }, focuses: true } }),
    db.category.findMany({ orderBy: { position: "asc" } }),
    db.focus.findMany({ orderBy: { position: "asc" } }),
  ]);
  if (!product) notFound();
  return (
    <>
      <AdminHeader
        title={product.name}
        sub={product.modelCode}
        action={
          <Link href={`/product/${product.slug}`} className="inline-flex items-center gap-1 text-[12px] text-subtle underline underline-offset-4 hover:text-ink">
            View in store <Arrow />
          </Link>
        }
      />
      <ProductForm
        categories={categories}
        focuses={focuses}
        values={{
          id: product.id,
          name: product.name,
          slug: product.slug,
          modelCode: product.modelCode,
          brand: product.brand,
          tagline: product.tagline,
          description: product.description,
          price: (product.price / 100).toString(),
          compareAtPrice: product.compareAtPrice ? (product.compareAtPrice / 100).toString() : "",
          stock: String(product.stock),
          categoryId: product.categoryId,
          useType: product.useType,
          dimensions: product.dimensions,
          materials: product.materials,
          images: product.images.map((i) => i.url).join("\n"),
          highlights: parseJson<string[]>(product.highlights, []).join("\n"),
          specs: parseJson<[string, string][]>(product.specs, []).map(([k, v]) => `${k}: ${v}`).join("\n"),
          featured: product.featured,
          isNew: product.isNew,
          active: product.active,
          focusIds: product.focuses.map((f) => f.id),
        }}
      />
    </>
  );
}
