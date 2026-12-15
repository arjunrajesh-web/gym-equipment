import Image from "next/image";
import Link from "next/link";
import { db } from "@/lib/db";
import { formatPrice } from "@/lib/format";
import { AdminHeader, Table } from "@/components/admin/ui";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/misc";

export const metadata = { title: "Products" };

export default async function AdminProducts({ searchParams }: PageProps<"/admin/products">) {
  const { saved } = await searchParams;
  const products = await db.product.findMany({
    orderBy: [{ category: { position: "asc" } }, { modelCode: "asc" }],
    include: { category: true, images: { take: 1, orderBy: { position: "asc" } } },
  });
  return (
    <>
      <AdminHeader
        title="Products"
        sub={`${products.length} products`}
        action={
          <ButtonLink href="/admin/products/new" glyph size="sm">
            New product
          </ButtonLink>
        }
      />
      {saved && <p className="mb-6 rounded-xl bg-success/8 px-4 py-3 text-[13px] text-success">Product saved.</p>}
      <Table head={["", "Product", "Category", "Price", "Stock", "Status"]}>
        {products.map((p) => (
          <tr key={p.id} className="hover:bg-canvas">
            <td className="w-16 px-4 py-3">
              <div className="relative size-10 overflow-hidden rounded-lg bg-stone">
                {p.images[0] && <Image src={p.images[0].url} alt="" fill sizes="40px" className="object-cover" />}
              </div>
            </td>
            <td className="px-4 py-3">
              <Link href={`/admin/products/${p.id}`} className="underline-offset-4 hover:underline">
                <span className="text-subtle">{p.brand} {p.modelCode} · </span>
                {p.name}
              </Link>
            </td>
            <td className="px-4 py-3 text-subtle">{p.category.name}</td>
            <td className="px-4 py-3 tabular-nums">{formatPrice(p.price)}</td>
            <td className={`px-4 py-3 tabular-nums ${p.stock <= 5 ? "text-danger" : ""}`}>{p.stock}</td>
            <td className="px-4 py-3">
              <div className="flex gap-1.5">
                <Badge tone={p.active ? "default" : "outline"}>{p.active ? "Active" : "Hidden"}</Badge>
                {p.featured && <Badge tone="outline">Featured</Badge>}
              </div>
            </td>
          </tr>
        ))}
      </Table>
    </>
  );
}
