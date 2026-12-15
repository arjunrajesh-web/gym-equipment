export type PaymentOrder = {
  id: string;
  number: string;
  email: string;
  currency: string;
  shipping: number;
  tax: number;
  total: number;
  items: { name: string; modelCode: string; unitPrice: number; quantity: number; image: string }[];
};

export type CheckoutSession = {
  /** Where to send the shopper to pay. */
  redirectUrl: string;
  /** Provider-side reference stored on the order (session id, intent id…). */
  reference: string;
};

export type PaymentResult = {
  orderId: string;
  reference: string;
  status: "paid" | "failed";
};

/**
 * Every payment provider implements this. Checkout code only talks to this
 * interface, so switching to Razorpay/PayPal later is a new adapter + env var.
 */
export interface PaymentProvider {
  readonly id: string;
  readonly label: string;
  createCheckout(order: PaymentOrder): Promise<CheckoutSession>;
  /** Verify an incoming webhook request; null if it's not an event we act on. */
  verifyWebhook(request: Request): Promise<PaymentResult | null>;
  /** Ask the provider for the current state of a payment reference. */
  getStatus(reference: string): Promise<"paid" | "pending" | "failed">;
}
