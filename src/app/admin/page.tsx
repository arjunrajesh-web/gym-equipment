import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate, formatPrice } from "@/lib/format";
import { AdminHeader, Table } from "@/components/admin/ui";
import { StatusPill } from "@/components/orders/order-detail";
import { site } from "@/config/site";
import { Arrow } from "@/components/ui/arrow";

export const metadata = { title: "Dashboard" };

const daysAgo = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000);

export default async function AdminDashboard() {
  const since = daysAgo(30);
  const [revenue, paidCount, toFulfil, lowStock, newConsults, recent, newEnquiries, enquiries30] = await Promise.all([
    db.order.aggregate({ _sum: { total: true }, where: { status: { notIn: ["PENDING", "CANCELLED"] }, createdAt: { gte: since } } }),
    db.order.count({ where: { status: { notIn: ["PENDING", "CANCELLED"] }, createdAt: { gte: since } } }),
    db.order.count({ where: { status: { in: ["PAID", "PROCESSING"] } } }),
    db.product.findMany({ where: { active: true, stock: { lte: 5 } }, orderBy: { stock: "asc" }, take: 6 }),
    db.consultationRequest.count({ where: { status: "NEW" } }),
    db.order.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
    db.enquiry.count({ where: { status: "NEW" } }),
    db.enquiry.count({ where: { createdAt: { gte: since } } }),
  ]);

  const stats = site.enquiryMode
    ? [
        { label: "New enquiries", value: String(newEnquiries), href: "/admin/enquiries" },
        { label: "Enquiries · 30 days", value: String(enquiries30), href: "/admin/enquiries" },
        { label: "New consultations", value: String(newConsults), href: "/admin/consultations" },
        { label: "Low-stock products", value: String(lowStock.length), href: "/admin/products" },
      ]
    : [
    { label: "Revenue · 30 days", value: formatPrice(revenue._sum.total ?? 0) },
    { label: "Paid orders · 30 days", value: String(paidCount) },
    { label: "To fulfil", value: String(toFulfil), href: "/admin/orders?status=PAID" },
    { label: "New consultations", value: String(newConsults), href: "/admin/consultations" },
      ];

  return (
    <>
      <AdminHeader title="Dashboard" sub="An overview of the last 30 days." />
      <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const body = (
            <>
              <p className="text-[12px] text-subtle">{s.label}</p>
              <p className="mt-3 text-[30px] font-light tracking-display tabular-nums">{s.value}</p>
            </>
          );
          return s.href ? (
            <Link key={s.label} href={s.href} className="bg-surface p-6 hover:bg-canvas">
              {body}
            </Link>
          ) : (
            <div key={s.label} className="bg-surface p-6">
              {body}
            </div>
          );
        })}
      </div>

      <div className="mt-10 grid gap-10 xl:grid-cols-[2fr_1fr]">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px]">Recent orders</h2>
            <Link href="/admin/orders" className="inline-flex items-center gap-1 text-[12px] text-subtle hover:text-ink">
              All orders <Arrow />
            </Link>
          </div>
          <Table head={["Order", "Customer", "Date", "Status", "Total"]}>
            {recent.map((o) => (
              <tr key={o.id} className="hover:bg-canvas">
                <td className="px-4 py-3">
                  <Link href={`/admin/orders/${o.id}`} className="underline-offset-4 hover:underline">
                    {o.number}
                  </Link>
                </td>
                <td className="px-4 py-3 text-subtle">{o.email}</td>
                <td className="px-4 py-3 text-subtle">{formatDate(o.createdAt)}</td>
                <td className="px-4 py-3">
                  <StatusPill status={o.status} />
                </td>
                <td className="px-4 py-3 tabular-nums">{formatPrice(o.total, o.currency)}</td>
              </tr>
            ))}
          </Table>
        </section>
        <section className="space-y-4">
          <h2 className="text-[15px]">Low stock</h2>
          <ul className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-surface">
            {lowStock.length === 0 && <li className="p-4 text-[13px] text-subtle">All products are well stocked.</li>}
            {lowStock.map((p) => (
              <li key={p.id}>
                <Link href={`/admin/products/${p.id}`} className="flex items-center justify-between gap-4 p-4 text-[13px] hover:bg-canvas">
                  <span>
                    <span className="text-subtle">{p.modelCode} · </span>
                    {p.name}
                  </span>
                  <span className={p.stock === 0 ? "text-danger" : ""}>{p.stock} left</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
