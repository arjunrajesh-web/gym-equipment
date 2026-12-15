import "server-only";
import Stripe from "stripe";
import { site } from "@/config/site";
import type { PaymentProvider } from "./types";

let client: Stripe | null = null;
function stripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  client ??= new Stripe(key);
  return client;
}

function absolute(url: string) {
  return url.startsWith("http") ? url : new URL(url, site.url).toString();
}

/** Stripe hosted Checkout: card data never touches our servers. */
export const stripeProvider: PaymentProvider = {
  id: "stripe",
  label: "Card, Apple Pay & Google Pay (Stripe)",
  async createCheckout(order) {
    const currency = order.currency.toLowerCase();
    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = order.items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency,
        unit_amount: item.unitPrice,
        product_data: { name: `${item.modelCode} · ${item.name}`, images: [item.image] },
      },
    }));
    if (order.shipping > 0)
      lineItems.push({
        quantity: 1,
        price_data: { currency, unit_amount: order.shipping, product_data: { name: "Delivery" } },
      });
    if (order.tax > 0)
      lineItems.push({
        quantity: 1,
        price_data: { currency, unit_amount: order.tax, product_data: { name: "Estimated tax" } },
      });

    const session = await stripe().checkout.sessions.create(
      {
        mode: "payment",
        customer_email: order.email,
        client_reference_id: order.id,
        metadata: { orderId: order.id, orderNumber: order.number },
        line_items: lineItems,
        success_url: absolute(`/checkout/success?order=${order.number}&session_id={CHECKOUT_SESSION_ID}`),
        cancel_url: absolute(`/checkout?cancelled=${order.number}`),
      },
      { idempotencyKey: `checkout-${order.id}` },
    );
    if (!session.url) throw new Error("Stripe did not return a checkout URL");
    return { reference: session.id, redirectUrl: session.url };
  },
  async verifyWebhook(request) {
    const secret = process.env.STRIPE_WEBHOOK_SECRET;
    const signature = request.headers.get("stripe-signature");
    if (!secret || !signature) return null;
    const body = await request.text();
    const event = stripe().webhooks.constructEvent(body, signature, secret);
    if (
      event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded"
    ) {
      const session = event.data.object as Stripe.Checkout.Session;
      if (session.payment_status !== "paid" || !session.metadata?.orderId) return null;
      return { orderId: session.metadata.orderId, reference: session.id, status: "paid" };
    }
    if (event.type === "checkout.session.async_payment_failed") {
      const session = event.data.object as Stripe.Checkout.Session;
      if (!session.metadata?.orderId) return null;
      return { orderId: session.metadata.orderId, reference: session.id, status: "failed" };
    }
    return null;
  },
  async getStatus(reference) {
    const session = await stripe().checkout.sessions.retrieve(reference);
    if (session.payment_status === "paid") return "paid";
    if (session.status === "expired") return "failed";
    return "pending";
  },
};
