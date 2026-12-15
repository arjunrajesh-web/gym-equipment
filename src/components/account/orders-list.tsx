import Image from "next/image";
import Link from "next/link";
import { formatDate, formatPrice } from "@/lib/format";
import { StatusPill } from "@/components/orders/order-detail";
import { Arrow } from "@/components/ui/arrow";

export function OrdersList({
  orders,
}: {
  orders: { id: string; number: string; status: string; total: number; currency: string; createdAt: Date; items: { image: string; quantity: number }[] }[];
}) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {orders.map((o) => (
        <li key={o.id}>
          <Link href={`/account/orders/${o.number}`} className="group flex flex-wrap items-center gap-5 py-5">
            <div className="flex -space-x-3">
              {o.items.slice(0, 3).map((item, i) => (
                <div key={i} className="relative size-12 overflow-hidden rounded-xl border-2 border-canvas bg-stone">
                  {item.image && <Image src={item.image} alt="" fill sizes="48px" className="object-cover" />}
                </div>
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[14px]">{o.number}</p>
              <p className="text-[12px] text-subtle">
                {formatDate(o.createdAt)} · {o.items.reduce((n, i) => n + i.quantity, 0)} item(s)
              </p>
            </div>
            <StatusPill status={o.status} />
            <p className="w-24 text-right text-[14px] tabular-nums">{formatPrice(o.total, o.currency)}</p>
            <Arrow direction="right" className="text-subtle transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
