import { NextResponse } from "next/server";
import { getPaymentProvider } from "@/lib/payments";
import { markOrderPaid, markOrderPaymentFailed } from "@/lib/orders";

/** Payment provider webhooks. Point Stripe at /api/webhooks/payments. */
export async function POST(request: Request) {
  const provider = getPaymentProvider();
  let result;
  try {
    result = await provider.verifyWebhook(request);
  } catch (error) {
    console.error("Webhook verification failed", error);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }
  if (!result) return NextResponse.json({ received: true });

  if (result.status === "paid") await markOrderPaid(result.orderId, result.reference);
  else await markOrderPaymentFailed(result.orderId, result.reference);

  return NextResponse.json({ received: true });
}
