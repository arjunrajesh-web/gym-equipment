import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { db } from "@/lib/db";
import { formatPrice } from "@/lib/format";
import { canAccessOrder } from "@/lib/order-access";
import { completeMockPayment } from "@/app/actions/checkout";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { requireOnlineSelling } from "@/lib/selling";

export const metadata: Metadata = { title: "Test payment", robots: { index: false } };

export default async function MockPayPage({ params, searchParams }: PageProps<"/checkout/pay/[number]">) {
  requireOnlineSelling();
  const { number } = await params;
  const { declined } = await searchParams;
  const order = await db.order.findUnique({ where: { number }, include: { items: true } });
  if (!order || order.paymentProvider !== "mock" || !(await canAccessOrder(order))) notFound();
  if (order.status !== "PENDING") redirect(`/checkout/success?order=${order.number}`);

  return (
    <div className="container-x flex flex-1 items-center justify-center py-16">
      <div className="w-full max-w-md space-y-8 rounded-[var(--radius-frame)] border border-line bg-surface p-8 sm:p-10">
        <div className="flex items-center justify-between">
          <Logo className="rounded-lg bg-black px-3 py-1.5" imageClassName="h-8" />
          <span className="rounded-full bg-stone px-2.5 py-1 text-[11px] font-medium">Test mode</span>
        </div>
        <div className="space-y-2">
          <p className="text-[12px] text-subtle">Order {order.number}</p>
          <p className="text-[clamp(2rem,4vw,2.6rem)] font-light tracking-display tabular-nums">{formatPrice(order.total, order.currency)}</p>
          <p className="text-[13px] text-subtle">
            {order.items.reduce((n, i) => n + i.quantity, 0)} item(s) · {order.email}
          </p>
        </div>
        {declined && (
          <p role="alert" className="rounded-xl bg-danger/8 px-4 py-3 text-[13px] text-danger">
            The test payment was declined. Your order is saved — try again below.
          </p>
        )}
        <p className="rounded-xl bg-stone/70 px-4 py-3 text-[12.5px] leading-relaxed text-ink-soft">
          This is the built-in test payment provider. No card is charged. Set <code>PAYMENT_PROVIDER=stripe</code> with your
          keys to take real payments.
        </p>
        <div className="grid gap-2">
          <form action={completeMockPayment}>
            <input type="hidden" name="number" value={order.number} />
            <input type="hidden" name="outcome" value="success" />
            <Button size="lg" glyph className="w-full">
              Simulate successful payment
            </Button>
          </form>
          <form action={completeMockPayment}>
            <input type="hidden" name="number" value={order.number} />
            <input type="hidden" name="outcome" value="fail" />
            <Button size="lg" variant="outline" className="w-full">
              Simulate declined payment
            </Button>
          </form>
        </div>
        <p className="flex items-center justify-center gap-2 text-[11.5px] text-subtle">
          <Lock className="size-3.5" strokeWidth={1.5} /> Secured payment page
        </p>
      </div>
    </div>
  );
}
