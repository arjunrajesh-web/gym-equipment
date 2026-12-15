"use client";

import { useEffect } from "react";
import { useCart } from "@/store/cart";

/** Empty the cart once per confirmed order (revisiting the page won't wipe a new cart). */
export function ClearCart({ orderNumber }: { orderNumber: string }) {
  const hydrated = useCart((s) => s.hydrated);
  useEffect(() => {
    if (!hydrated) return;
    const key = "unisports-cleared-orders";
    const done: string[] = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (done.includes(orderNumber)) return;
    useCart.getState().clear();
    localStorage.setItem(key, JSON.stringify([orderNumber, ...done].slice(0, 20)));
  }, [hydrated, orderNumber]);
  return null;
}
