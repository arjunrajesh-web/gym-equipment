import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { OrdersList } from "@/components/account/orders-list";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/misc";

export const metadata = { title: "Orders" };

export default async function OrdersPage() {
  const user = await requireUser("/account/orders");
  const orders = await db.order.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, include: { items: true } });
  return (
    <section className="space-y-6">
      <h2 className="text-[17px] font-light">Orders</h2>
      {orders.length ? (
        <OrdersList orders={orders} />
      ) : (
        <EmptyState title="No orders yet." action={<ButtonLink href="/shop" glyph>Explore equipment</ButtonLink>} />
      )}
    </section>
  );
}
