import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { canAccessOrder } from "@/lib/order-access";
import { getPaymentProvider } from "@/lib/payments";
import { markOrderPaid } from "@/lib/orders";
import { getCurrentUser } from "@/lib/session";
import { OrderDetail } from "@/components/orders/order-detail";
import { ClearCart } from "@/components/checkout/clear-cart";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow, TwoTone } from "@/components/ui/typography";
import { requireOnlineSelling } from "@/lib/selling";

export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };

export default async function SuccessPage({ searchParams }: PageProps<"/checkout/success">) {
  requireOnlineSelling();
  const sp = await searchParams;
  const number = typeof sp.order === "string" ? sp.order : "";
  const sessionId = typeof sp.session_id === "string" ? sp.session_id : undefined;

  let order = await db.order.findUnique({ where: { number } });
  if (!order || !(await canAccessOrder(order))) notFound();

  // Return-URL confirmation: if the webhook hasn't arrived yet, ask the provider directly.
  if (order.status === "PENDING" && sessionId && sessionId === order.paymentRef && order.paymentProvider !== "mock") {
    const status = await getPaymentProvider(order.paymentProvider).getStatus(sessionId);
    if (status === "paid") await markOrderPaid(order.id, sessionId);
  }

  const full = await db.order.findUniqueOrThrow({ where: { id: order.id }, include: { items: true, events: true } });
  order = full;
  const paid = full.status !== "PENDING";
  const user = await getCurrentUser();

  return (
    <div className="container-x py-14 sm:py-20">
      {paid && <ClearCart orderNumber={full.number} />}
      <div className="mb-14 max-w-2xl space-y-5">
        <Eyebrow>{paid ? "Order confirmed" : "Awaiting payment"}</Eyebrow>
        <TwoTone
          as="h1"
          lead={paid ? "Thank you." : "Almost there."}
          rest={paid ? "Your order is confirmed and our team is preparing it." : "We haven’t received payment confirmation yet."}
        />
        <p className="text-subtle">
          Your order number is {full.number} — use it with {full.email} to track your delivery at any time. {full.deliveryMethod === "WHITE_GLOVE" && "Our installation team will call to schedule your delivery window."}
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          <ButtonLink href={user ? `/account/orders/${full.number}` : `/track?order=${full.number}&email=${encodeURIComponent(full.email)}`} glyph>
            Track this order
          </ButtonLink>
          <ButtonLink href="/shop" variant="outline">
            Continue shopping
          </ButtonLink>
        </div>
      </div>
      <OrderDetail order={full} />
    </div>
  );
}
