import { site } from "@/config/site";
import { db } from "@/lib/db";
import { AdminHeader } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/product-form";

export const metadata = { title: "New product" };

export default async function NewProductPage() {
  const [categories, focuses] = await Promise.all([db.category.findMany({ orderBy: { position: "asc" } }), db.focus.findMany({ orderBy: { position: "asc" } })]);
  return (
    <>
      <AdminHeader title="New product" />
      <ProductForm
        categories={categories}
        focuses={focuses}
        values={{
          name: "", slug: "", modelCode: "", brand: site.partner.name, tagline: "", description: "", price: "", compareAtPrice: "", stock: "0",
          categoryId: "", useType: "BOTH", dimensions: "", materials: "", images: "", highlights: "", specs: "",
          featured: false, isNew: true, active: true, focusIds: [],
        }}
      />
    </>
  );
}
