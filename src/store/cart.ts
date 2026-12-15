"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = {
  productId: string;
  slug: string;
  name: string;
  modelCode: string;
  image: string;
  price: number; // display only — server always re-prices at checkout
  quantity: number;
  maxQuantity: number;
};

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  hydrated: boolean;
  setHydrated: () => void;
  open: () => void;
  close: () => void;
  add: (line: Omit<CartLine, "quantity">, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  replace: (lines: CartLine[]) => void;
  clear: () => void;
};

const clamp = (q: number, max: number) => Math.max(1, Math.min(q, Math.max(1, max)));

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      add: (line, quantity = 1) =>
        set((state) => {
          const existing = state.lines.find((l) => l.productId === line.productId);
          const lines = existing
            ? state.lines.map((l) =>
                l.productId === line.productId ? { ...l, ...line, quantity: clamp(l.quantity + quantity, line.maxQuantity) } : l,
              )
            : [...state.lines, { ...line, quantity: clamp(quantity, line.maxQuantity) }];
          return { lines, isOpen: true };
        }),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          lines: state.lines.map((l) => (l.productId === productId ? { ...l, quantity: clamp(quantity, l.maxQuantity) } : l)),
        })),
      remove: (productId) => set((state) => ({ lines: state.lines.filter((l) => l.productId !== productId) })),
      replace: (lines) => set({ lines }),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "unisports-cart",
      partialize: (state) => ({ lines: state.lines }),
      // Note: runs synchronously during create(), so use the passed state, not `useCart`.
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.quantity, 0);
export const cartSubtotal = (lines: CartLine[]) => lines.reduce((n, l) => n + l.price * l.quantity, 0);
