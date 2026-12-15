"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { site } from "@/config/site";
import { useCart } from "@/store/cart";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "./quantity-stepper";

export function PurchasePanel({
  product,
}: {
  product: { id: string; slug: string; name: string; modelCode: string; image: string; price: number; stock: number };
}) {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const [quantity, setQuantity] = useState(1);
  const max = Math.min(product.stock, site.commerce.maxQuantity);
  const soldOut = product.stock <= 0;

  const line = {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    modelCode: product.modelCode,
    image: product.image,
    price: product.price,
    maxQuantity: max,
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        {!soldOut && <QuantityStepper value={quantity} max={max} onChange={setQuantity} label={product.name} />}
        <p className="text-[12px] text-subtle">
          {soldOut ? (
            "Currently sold out — a specialist can advise on lead times."
          ) : product.stock <= 5 ? (
            <>
              <span className="mr-1.5 inline-block size-1.5 rounded-full bg-accent align-middle" />
              Only {product.stock} left in stock
            </>
          ) : (
            <>
              <span className="mr-1.5 inline-block size-1.5 rounded-full bg-success align-middle" />
              In stock · ships in 5–10 days
            </>
          )}
        </p>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <Button size="lg" glyph disabled={soldOut} onClick={() => add(line, quantity)}>
          Add to cart
        </Button>
        <Button
          size="lg"
          variant="outline"
          disabled={soldOut}
          onClick={() => {
            add(line, quantity);
            useCart.getState().close();
            router.push("/checkout");
          }}
        >
          Buy now
        </Button>
      </div>
    </div>
  );
}
