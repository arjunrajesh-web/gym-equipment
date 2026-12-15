"use client";

import { useEffect, useRef } from "react";
import { mergeCart, refreshCart, saveCart } from "@/app/actions/cart";
import { useCart } from "@/store/cart";

const OWNER_KEY = "unisports-cart-owner";

/**
 * Keeps the browser cart honest:
 *  - re-prices it from the server on load,
 *  - merges it into the account cart on sign-in and saves changes,
 *  - clears it after sign-out so a shared computer doesn't leak a cart.
 */
export function CartSync({ userId }: { userId: string | null }) {
  const hydrated = useCart((s) => s.hydrated);
  const ready = useRef(false);

  useEffect(() => {
    if (!hydrated) return;
    let cancelled = false;
    const previousOwner = localStorage.getItem(OWNER_KEY);
    const { lines, replace, clear } = useCart.getState();
    const minimal = lines.map(({ productId, quantity }) => ({ productId, quantity }));

    (async () => {
      if (!userId && previousOwner) {
        clear();
        localStorage.removeItem(OWNER_KEY);
      } else if (userId) {
        const merged = await mergeCart(previousOwner && previousOwner !== userId ? [] : minimal);
        if (!cancelled) replace(merged);
        localStorage.setItem(OWNER_KEY, userId);
      } else if (minimal.length) {
        const fresh = await refreshCart(minimal);
        if (!cancelled) replace(fresh);
      }
      ready.current = true;
    })();
    return () => {
      cancelled = true;
    };
  }, [hydrated, userId]);

  useEffect(() => {
    if (!userId) return;
    let timer: ReturnType<typeof setTimeout>;
    const unsubscribe = useCart.subscribe((state, prev) => {
      if (!ready.current || state.lines === prev.lines) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        saveCart(state.lines.map(({ productId, quantity }) => ({ productId, quantity })));
      }, 600);
    });
    return () => {
      unsubscribe();
      clearTimeout(timer);
    };
  }, [userId]);

  return null;
}
