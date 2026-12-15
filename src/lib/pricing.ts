import { site } from "@/config/site";

export type DeliveryMethod = "STANDARD" | "WHITE_GLOVE";

export const deliveryOptions: {
  id: DeliveryMethod;
  label: string;
  description: string;
}[] = [
  {
    id: "STANDARD",
    label: "Standard delivery",
    description: "Curbside delivery in 5–10 business days. Complimentary over $1,500.",
  },
  {
    id: "WHITE_GLOVE",
    label: "Delivery & installation",
    description: "Scheduled delivery to your room of choice, full assembly, set-up and packaging removal.",
  },
];

export function computeTotals(subtotal: number, method: DeliveryMethod = "STANDARD") {
  const { freeShippingThreshold, standardShipping, whiteGloveShipping, taxRate } = site.commerce;
  const shipping =
    subtotal === 0
      ? 0
      : method === "WHITE_GLOVE"
        ? whiteGloveShipping
        : subtotal >= freeShippingThreshold
          ? 0
          : standardShipping;
  const tax = Math.round(subtotal * taxRate);
  return { subtotal, shipping, tax, total: subtotal + shipping + tax };
}
