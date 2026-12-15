"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { site } from "@/config/site";
import { cartSubtotal, useCart } from "@/store/cart";
import { ButtonLink } from "@/components/ui/button";
import { QuantityStepper } from "@/components/product/quantity-stepper";
import { Sheet } from "./sheet";

export function CartDrawer() {
  const { lines, isOpen, close, setQuantity, remove } = useCart();
  const subtotal = cartSubtotal(lines);
  const toFree = site.commerce.freeShippingThreshold - subtotal;

  return (
    <Sheet open={isOpen} onClose={close} label="Shopping cart">
      <div className="flex h-16 items-center justify-between border-b border-line px-6">
        <p className="text-[15px]">
          Your cart <span className="text-subtle">({lines.reduce((n, l) => n + l.quantity, 0)})</span>
        </p>
        <button onClick={close} className="grid size-10 place-items-center rounded-full hover:bg-stone" aria-label="Close cart">
          <X className="size-5" strokeWidth={1.25} />
        </button>
      </div>

      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
          <p className="text-title font-light tracking-tightish">Your cart is empty.</p>
          <p className="text-subtle">Explore the Toorx range.</p>
          <ButtonLink href="/shop" glyph onClick={close}>
            Explore equipment
          </ButtonLink>
        </div>
      ) : (
        <>
          {subtotal > 0 && (
            <div className="border-b border-line px-6 py-3 text-[12px] text-subtle">
              {toFree > 0
                ? `Add ${formatPrice(toFree)} more for complimentary standard delivery.`
                : "Your order qualifies for complimentary standard delivery."}
            </div>
          )}
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
            {lines.map((line) => (
              <li key={line.productId} className="flex gap-4 py-5">
                <Link href={`/product/${line.slug}`} onClick={close} className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-xl bg-stone">
                  {line.image && <Image src={line.image} alt="" fill sizes="80px" className="object-cover" />}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] text-subtle">{line.modelCode}</p>
                      <Link href={`/product/${line.slug}`} onClick={close} className="block truncate text-[14px] hover:underline">
                        {line.name}
                      </Link>
                    </div>
                    <p className="shrink-0 text-[13px] tabular-nums">{formatPrice(line.price * line.quantity)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <QuantityStepper
                      value={line.quantity}
                      max={line.maxQuantity}
                      onChange={(q) => setQuantity(line.productId, q)}
                      size="sm"
                      label={line.name}
                    />
                    <button onClick={() => remove(line.productId)} className="text-[12px] text-subtle underline-offset-4 hover:text-ink hover:underline">
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="space-y-4 border-t border-line p-6">
            <div className="flex items-baseline justify-between">
              <span className="text-subtle">Subtotal</span>
              <span className="text-[17px] tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-[12px] text-subtle">Delivery and taxes are calculated at checkout.</p>
            <div className="grid grid-cols-2 gap-2">
              <ButtonLink href="/cart" variant="outline" onClick={close}>
                View cart
              </ButtonLink>
              <ButtonLink href="/checkout" glyph onClick={close}>
                Checkout
              </ButtonLink>
            </div>
          </div>
        </>
      )}
    </Sheet>
  );
}
