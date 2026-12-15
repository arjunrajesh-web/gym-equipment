import type { Metadata } from "next";
import { CartView } from "@/components/checkout/cart-view";
import { requireOnlineSelling } from "@/lib/selling";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  requireOnlineSelling();
  return (
    <div className="container-x py-12 sm:py-16">
      <h1 className="mb-10 text-headline font-light tracking-display">Your cart</h1>
      <CartView />
    </div>
  );
}
