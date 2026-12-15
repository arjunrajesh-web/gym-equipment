import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { OrderDetail } from "@/components/orders/order-detail";

export default async function AccountOrderPage({ params }: PageProps<"/account/orders/[number]">) {
  const { number } = await params;
  const user = await requireUser(`/account/orders/${number}`);
  const order = await db.order.findFirst({ where: { number, userId: user.id }, include: { items: true, events: true } });
  if (!order) notFound();
  return (
    <div className="space-y-8">
      <Link href="/account/orders" className="text-[12px] text-subtle hover:text-ink">
        ← All orders
      </Link>
      <OrderDetail order={order} />
    </div>
  );
}
