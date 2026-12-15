"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { computeTotals } from "@/lib/pricing";
import { site } from "@/config/site";
import { cartSubtotal, useCart } from "@/store/cart";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/misc";
import { QuantityStepper } from "@/components/product/quantity-stepper";

export function CartView() {
  const { lines, hydrated, setQuantity, remove } = useCart();
  if (!hydrated) return <div className="h-64 animate-pulse rounded-[var(--radius-card)] bg-stone/60" />;
  if (lines.length === 0)
    return (
      <EmptyState
        title="Your cart is empty."
        body="Explore the Toorx range."
        action={
          <ButtonLink href="/shop" glyph>
            Explore equipment
          </ButtonLink>
        }
      />
    );

  const subtotal = cartSubtotal(lines);
  const totals = computeTotals(subtotal, "STANDARD");

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
      <ul className="divide-y divide-line border-y border-line">
        {lines.map((line) => (
          <li key={line.productId} className="grid grid-cols-[96px_1fr] gap-5 py-6 sm:grid-cols-[120px_1fr]">
            <Link href={`/product/${line.slug}`} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-stone">
              {line.image && <Image src={line.image} alt="" fill sizes="120px" className="object-cover" />}
            </Link>
            <div className="flex flex-col justify-between gap-4 sm:flex-row">
              <div className="space-y-1">
                <p className="text-[12px] text-subtle">{line.modelCode}</p>
                <Link href={`/product/${line.slug}`} className="text-[16px] hover:underline">
                  {line.name}
                </Link>
                <p className="text-[13px] text-subtle">{formatPrice(line.price)} each</p>
              </div>
              <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
                <p className="text-[15px] tabular-nums">{formatPrice(line.price * line.quantity)}</p>
                <div className="flex items-center gap-4">
                  <QuantityStepper value={line.quantity} max={line.maxQuantity} onChange={(q) => setQuantity(line.productId, q)} size="sm" label={line.name} />
                  <button onClick={() => remove(line.productId)} className="text-[12px] text-subtle underline-offset-4 hover:text-ink hover:underline">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit space-y-5 rounded-[var(--radius-card)] border border-line bg-surface p-6 lg:sticky lg:top-24">
        <p className="text-[15px]">Order summary</p>
        <dl className="space-y-3 text-[13px]">
          <div className="flex justify-between">
            <dt className="text-subtle">Subtotal</dt>
            <dd className="tabular-nums">{formatPrice(totals.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-subtle">Standard delivery</dt>
            <dd className="tabular-nums">{totals.shipping === 0 ? "Complimentary" : formatPrice(totals.shipping)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-subtle">Estimated tax</dt>
            <dd className="tabular-nums">{formatPrice(totals.tax)}</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 text-[15px]">
            <dt>Estimated total</dt>
            <dd className="tabular-nums">{formatPrice(totals.total)}</dd>
          </div>
        </dl>
        {subtotal < site.commerce.freeShippingThreshold && (
          <p className="text-[12px] text-subtle">
            Add {formatPrice(site.commerce.freeShippingThreshold - subtotal)} more for complimentary standard delivery.
          </p>
        )}
        <ButtonLink href="/checkout" glyph size="lg" className="w-full">
          Continue to checkout
        </ButtonLink>
        <p className="text-center text-[11.5px] text-subtle">Delivery with installation can be selected at checkout.</p>
      </aside>
    </div>
  );
}
