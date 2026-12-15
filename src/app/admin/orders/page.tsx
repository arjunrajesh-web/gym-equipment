import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate, formatPrice } from "@/lib/format";
import { ORDER_STATUSES, statusLabel } from "@/lib/order-status";
import { AdminHeader, Table } from "@/components/admin/ui";
import { StatusPill } from "@/components/orders/order-detail";
import { Chip } from "@/components/product/filter-bar";

export const metadata = { title: "Orders" };

export default async function AdminOrders({ searchParams }: PageProps<"/admin/orders">) {
  const { status, q } = await searchParams;
  const filter = typeof status === "string" && (ORDER_STATUSES as readonly string[]).includes(status) ? status : undefined;
  const search = typeof q === "string" ? q.trim().slice(0, 80) : "";
  const orders = await db.order.findMany({
    where: {
      ...(filter ? { status: filter } : {}),
      ...(search ? { OR: [{ number: { contains: search.toUpperCase() } }, { email: { contains: search.toLowerCase() } }, { shipName: { contains: search } }] } : {}),
    },
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { _count: { select: { items: true } } },
  });

  return (
    <>
      <AdminHeader title="Orders" sub={`${orders.length} shown`} />
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          <Chip href="/admin/orders" active={!filter}>
            All
          </Chip>
          {ORDER_STATUSES.map((s) => (
            <Chip key={s} href={`/admin/orders?status=${s}`} active={filter === s}>
              {statusLabel[s]}
            </Chip>
          ))}
        </div>
        <form className="flex gap-2">
          {filter && <input type="hidden" name="status" value={filter} />}
          <input
            name="q"
            defaultValue={search}
            placeholder="Order no., email or name"
            aria-label="Search orders"
            className="h-9 w-64 rounded-full border border-line bg-surface px-4 text-[13px] outline-none focus:border-ink"
          />
        </form>
      </div>
      <Table head={["Order", "Customer", "Date", "Delivery", "Status", "Total"]}>
        {orders.map((o) => (
          <tr key={o.id} className="hover:bg-canvas">
            <td className="px-4 py-3">
              <Link href={`/admin/orders/${o.id}`} className="underline-offset-4 hover:underline">
                {o.number}
              </Link>
            </td>
            <td className="px-4 py-3">
              <p>{o.shipName}</p>
              <p className="text-[12px] text-subtle">{o.email}</p>
            </td>
            <td className="px-4 py-3 text-subtle">{formatDate(o.createdAt, true)}</td>
            <td className="px-4 py-3 text-subtle">{o.deliveryMethod === "WHITE_GLOVE" ? "Installation" : "Standard"}</td>
            <td className="px-4 py-3">
              <StatusPill status={o.status} />
            </td>
            <td className="px-4 py-3 tabular-nums">{formatPrice(o.total, o.currency)}</td>
          </tr>
        ))}
        {orders.length === 0 && (
          <tr>
            <td colSpan={6} className="px-4 py-10 text-center text-subtle">
              No orders match.
            </td>
          </tr>
        )}
      </Table>
    </>
  );
}
