import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { AdminHeader } from "@/components/admin/ui";
import { OrderDetail } from "@/components/orders/order-detail";
import { OrderUpdateForm } from "@/components/admin/order-update-form";

export const metadata = { title: "Order" };

export default async function AdminOrderPage({ params }: PageProps<"/admin/orders/[id]">) {
  const { id } = await params;
  const order = await db.order.findUnique({ where: { id }, include: { items: true, events: true, user: { select: { name: true, email: true } } } });
  if (!order) notFound();
  return (
    <>
      <Link href="/admin/orders" className="mb-4 inline-block text-[12px] text-subtle hover:text-ink">
        ← All orders
      </Link>
      <AdminHeader
        title={order.number}
        sub={`${order.shipName} · ${order.email} · ${order.shipPhone} · ${order.user ? "Account customer" : "Guest checkout"} · Paid via ${order.paymentProvider}${order.paymentRef ? ` (${order.paymentRef})` : ""}`}
      />
      <div className="grid gap-10 xl:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          {order.notes && (
            <p className="rounded-xl bg-stone px-4 py-3 text-[13px]">
              <span className="text-subtle">Delivery notes: </span>
              {order.notes}
            </p>
          )}
          <OrderDetail order={order} />
        </div>
        <div className="xl:sticky xl:top-8 xl:self-start">
          <OrderUpdateForm order={order} />
        </div>
      </div>
    </>
  );
}
