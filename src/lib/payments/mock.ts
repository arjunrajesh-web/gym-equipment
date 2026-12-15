import "server-only";
import { randomBytes } from "crypto";
import type { PaymentProvider } from "./types";

/**
 * Built-in test provider. Sends the shopper to a branded test-payment page
 * inside the app where they can simulate success or failure. Disabled in
 * production unless PAYMENT_PROVIDER=mock is set explicitly.
 */
export const mockProvider: PaymentProvider = {
  id: "mock",
  label: "Test payment (no card charged)",
  async createCheckout(order) {
    const reference = `mock_${randomBytes(9).toString("hex")}`;
    return { reference, redirectUrl: `/checkout/pay/${order.number}` };
  },
  async verifyWebhook() {
    return null; // The mock provider confirms payments via a server action instead.
  },
  async getStatus() {
    return "pending";
  },
};
