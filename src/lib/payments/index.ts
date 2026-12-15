import "server-only";
import { mockProvider } from "./mock";
import { stripeProvider } from "./stripe";
import type { PaymentProvider } from "./types";

const providers: Record<string, PaymentProvider> = {
  mock: mockProvider,
  stripe: stripeProvider,
};

export function getPaymentProvider(id = process.env.PAYMENT_PROVIDER || "mock"): PaymentProvider {
  const provider = providers[id];
  if (!provider) throw new Error(`Unknown PAYMENT_PROVIDER "${id}"`);
  return provider;
}

export type { PaymentProvider } from "./types";
