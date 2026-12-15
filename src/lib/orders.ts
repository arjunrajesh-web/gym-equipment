import "server-only";
import { db } from "@/lib/db";

export { ORDER_STATUSES, statusLabel, type OrderStatus } from "@/lib/order-status";

export function generateOrderNumber() {
  const time = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.floor(Math.random() * 36 ** 3).toString(36).toUpperCase().padStart(3, "0");
  return `UNI-${time}${rand}`;
}

/**
 * Mark an order paid exactly once. Safe to call from webhooks, return
 * handlers and retries: only the first call that sees PENDING does anything.
 */
export async function markOrderPaid(orderId: string, reference: string) {
  return db.$transaction(async (tx) => {
    const claimed = await tx.order.updateMany({
      where: { id: orderId, status: "PENDING" },
      data: { status: "PAID", paidAt: new Date(), paymentRef: reference },
    });
    if (claimed.count === 0) return false;

    const items = await tx.orderItem.findMany({ where: { orderId } });
    for (const item of items) {
      if (!item.productId) continue;
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity }, popularity: { increment: item.quantity } },
      });
    }
    await tx.orderEvent.create({
      data: { orderId, status: "PAID", note: "Payment confirmed. Thank you for your order." },
    });
    const order = await tx.order.findUnique({ where: { id: orderId }, select: { userId: true } });
    if (order?.userId) await tx.cartItem.deleteMany({ where: { userId: order.userId } });
    return true;
  });
}

export async function markOrderPaymentFailed(orderId: string, reference: string) {
  const order = await db.order.findUnique({ where: { id: orderId } });
  if (!order || order.status !== "PENDING") return false;
  await db.orderEvent.create({
    data: { orderId, status: "PENDING", note: `Payment attempt failed (${reference}). Awaiting payment.` },
  });
  return true;
}

