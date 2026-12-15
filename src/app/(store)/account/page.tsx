import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { OrdersList } from "@/components/account/orders-list";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/misc";
import { Arrow } from "@/components/ui/arrow";

export const metadata = { title: "Your account" };

export default async function AccountPage() {
  const user = await requireUser();
  const [orders, wishCount, address] = await Promise.all([
    db.order.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 3, include: { items: true } }),
    db.wishlistItem.count({ where: { userId: user.id } }),
    db.address.findFirst({ where: { userId: user.id }, orderBy: { isDefault: "desc" } }),
  ]);
  const active = orders.find((o) => !["DELIVERED", "CANCELLED", "PENDING"].includes(o.status));

  return (
    <div className="space-y-12">
      <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-3">
        {[
          { label: "Active delivery", value: active ? active.number : "None", href: active ? `/account/orders/${active.number}` : "/account/orders" },
          { label: "Saved items", value: String(wishCount), href: "/account/wishlist" },
          { label: "Default address", value: address ? `${address.city}, ${address.country}` : "Not set", href: "/account/addresses" },
        ].map((s) => (
          <Link key={s.label} href={s.href} className="space-y-2 bg-canvas p-6 transition-colors hover:bg-surface">
            <p className="text-[12px] text-subtle">{s.label}</p>
            <p className="text-[18px] font-light tracking-tightish">{s.value}</p>
          </Link>
        ))}
      </div>
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-light">Recent orders</h2>
          <Link href="/account/orders" className="group/link inline-flex items-center gap-1 text-[12px] text-subtle hover:text-ink">
            View all <Arrow className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
        </div>
        {orders.length ? (
          <OrdersList orders={orders} />
        ) : (
          <EmptyState title="No orders yet." action={<ButtonLink href="/shop" glyph>Explore equipment</ButtonLink>} />
        )}
      </section>
    </div>
  );
}
