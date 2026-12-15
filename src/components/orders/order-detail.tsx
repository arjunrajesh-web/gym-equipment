import Image from "next/image";
import { formatDate, formatPrice } from "@/lib/format";
import { statusLabel, TRACKING_STEPS } from "@/lib/order-status";
import { cn } from "@/lib/utils";

type OrderWithRelations = {
  number: string;
  status: string;
  currency: string;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  deliveryMethod: string;
  createdAt: Date;
  shipName: string;
  shipLine1: string;
  shipLine2: string | null;
  shipCity: string;
  shipState: string;
  shipPostalCode: string;
  shipCountry: string;
  trackingCarrier: string | null;
  trackingNumber: string | null;
  items: { id: string; name: string; modelCode: string; image: string; unitPrice: number; quantity: number }[];
  events: { id: string; status: string; note: string | null; createdAt: Date }[];
};

export function StatusPill({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium",
        status === "DELIVERED" ? "bg-success/15 text-success" : status === "CANCELLED" ? "bg-danger/10 text-danger" : "bg-stone text-ink",
      )}
    >
      <span className={cn("size-1.5 rounded-full", status === "PENDING" ? "bg-subtle" : status === "CANCELLED" ? "bg-danger" : status === "DELIVERED" ? "bg-canvas" : "bg-success")} />
      {statusLabel[status] ?? status}
    </span>
  );
}

/** Horizontal progress across the tracking steps. */
export function TrackingProgress({ status }: { status: string }) {
  if (status === "CANCELLED" || status === "PENDING") return null;
  const current = TRACKING_STEPS.indexOf(status as (typeof TRACKING_STEPS)[number]);
  return (
    <ol className="grid grid-cols-5 gap-2" aria-label="Delivery progress">
      {TRACKING_STEPS.map((s, i) => (
        <li key={s} className="space-y-2.5">
          <div className={cn("h-[3px] rounded-full", i <= current ? "bg-accent" : "bg-line")} />
          <p className={cn("text-[11px] leading-tight", i <= current ? "text-ink" : "text-subtle")} aria-current={i === current ? "step" : undefined}>
            {statusLabel[s]}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function OrderDetail({ order }: { order: OrderWithRelations }) {
  const events = [...order.events].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[12px] text-subtle">Order {order.number}</p>
          <p className="text-[13px] text-subtle">Placed {formatDate(order.createdAt)}</p>
        </div>
        <StatusPill status={order.status} />
      </div>

      <TrackingProgress status={order.status} />

      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <section className="space-y-5">
          <h2 className="text-[15px]">Timeline</h2>
          <ol className="relative space-y-6 border-l border-line pl-6">
            {events.map((e, i) => (
              <li key={e.id} className="relative">
                <span className={cn("absolute -left-[29px] top-1 size-[9px] rounded-full border-2 border-canvas", i === 0 ? "bg-accent" : "bg-line-strong")} />
                <p className="text-[13.5px]">{statusLabel[e.status] ?? e.status}</p>
                {e.note && <p className="mt-0.5 text-[13px] text-subtle">{e.note}</p>}
                <p className="mt-1 text-[11.5px] text-subtle">{formatDate(e.createdAt, true)}</p>
              </li>
            ))}
          </ol>
          {order.trackingNumber && (
            <div className="rounded-2xl border border-line bg-surface p-5 text-[13px]">
              <p className="text-subtle">Carrier</p>
              <p>{order.trackingCarrier ?? "—"}</p>
              <p className="mt-3 text-subtle">Tracking number</p>
              <p className="font-mono text-[13px] tracking-wide">{order.trackingNumber}</p>
            </div>
          )}
        </section>

        <section className="space-y-5">
          <h2 className="text-[15px]">Items</h2>
          <ul className="divide-y divide-line border-y border-line">
            {order.items.map((item) => (
              <li key={item.id} className="flex gap-4 py-4">
                <div className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-lg bg-stone">
                  {item.image && <Image src={item.image} alt="" fill sizes="56px" className="object-cover" />}
                </div>
                <div className="flex flex-1 justify-between gap-3 text-[13px]">
                  <div>
                    <p>{item.name}</p>
                    <p className="text-[11.5px] text-subtle">
                      {item.modelCode} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="tabular-nums">{formatPrice(item.unitPrice * item.quantity, order.currency)}</p>
                </div>
              </li>
            ))}
          </ul>
          <dl className="space-y-2 text-[13px]">
            {[
              ["Subtotal", formatPrice(order.subtotal, order.currency)],
              [order.deliveryMethod === "WHITE_GLOVE" ? "Delivery & installation" : "Standard delivery", order.shipping === 0 ? "Complimentary" : formatPrice(order.shipping, order.currency)],
              ["Tax", formatPrice(order.tax, order.currency)],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <dt className="text-subtle">{k}</dt>
                <dd className="tabular-nums">{v}</dd>
              </div>
            ))}
            <div className="flex justify-between border-t border-line pt-2.5 text-[15px]">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatPrice(order.total, order.currency)}</dd>
            </div>
          </dl>
          <div className="text-[13px]">
            <p className="text-subtle">Delivering to</p>
            <p className="mt-1 leading-relaxed">
              {order.shipName}
              <br />
              {order.shipLine1}
              {order.shipLine2 ? `, ${order.shipLine2}` : ""}
              <br />
              {order.shipCity}, {order.shipState} {order.shipPostalCode}
              <br />
              {order.shipCountry}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
