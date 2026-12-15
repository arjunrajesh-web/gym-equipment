"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { computeTotals, type DeliveryMethod } from "@/lib/pricing";
import { site } from "@/config/site";
import type { CartLine } from "@/store/cart";
import { assertOnlineSelling } from "@/lib/selling";

const linesSchema = z
  .array(z.object({ productId: z.string().min(1).max(40), quantity: z.number().int().min(1).max(99) }))
  .max(50);

/** Look up live product data and rebuild cart lines (authoritative price & stock). */
async function hydrateLines(input: { productId: string; quantity: number }[]): Promise<CartLine[]> {
  if (input.length === 0) return [];
  const products = await db.product.findMany({
    where: { id: { in: input.map((l) => l.productId) }, active: true },
    include: { images: { orderBy: { position: "asc" }, take: 1 } },
  });
  return input
    .map((line) => {
      const p = products.find((x) => x.id === line.productId);
      if (!p || p.stock <= 0) return null;
      const max = Math.min(p.stock, site.commerce.maxQuantity);
      return {
        productId: p.id,
        slug: p.slug,
        name: p.name,
        modelCode: p.modelCode,
        image: p.images[0]?.url ?? "",
        price: p.price,
        quantity: Math.min(line.quantity, max),
        maxQuantity: max,
      } satisfies CartLine;
    })
    .filter((l): l is CartLine => l !== null);
}

/** Re-price a cart from the database. Used by the cart page and drawer. */
export async function refreshCart(raw: unknown) {
  assertOnlineSelling();
  const parsed = linesSchema.safeParse(raw);
  if (!parsed.success) return [];
  return hydrateLines(parsed.data);
}

/** On sign-in: merge the browser cart into the saved account cart. */
export async function mergeCart(raw: unknown) {
  assertOnlineSelling();
  const user = await getCurrentUser();
  const parsed = linesSchema.safeParse(raw);
  const local = parsed.success ? parsed.data : [];
  if (!user) return hydrateLines(local);

  const saved = await db.cartItem.findMany({ where: { userId: user.id } });
  const merged = new Map<string, number>();
  for (const s of saved) merged.set(s.productId, s.quantity);
  for (const l of local) merged.set(l.productId, Math.max(merged.get(l.productId) ?? 0, l.quantity));

  const lines = await hydrateLines([...merged].map(([productId, quantity]) => ({ productId, quantity })));
  await persist(user.id, lines);
  return lines;
}

/** Save the current cart for a signed-in user (no-op for guests). */
export async function saveCart(raw: unknown) {
  assertOnlineSelling();
  const user = await getCurrentUser();
  if (!user) return;
  const parsed = linesSchema.safeParse(raw);
  if (!parsed.success) return;
  const lines = await hydrateLines(parsed.data);
  await persist(user.id, lines);
}

async function persist(userId: string, lines: CartLine[]) {
  await db.$transaction([
    db.cartItem.deleteMany({ where: { userId } }),
    ...lines.map((l) => db.cartItem.create({ data: { userId, productId: l.productId, quantity: l.quantity } })),
  ]);
}

/** Authoritative quote for checkout: server prices + delivery + tax. */
export async function quoteCart(raw: unknown, method: DeliveryMethod) {
  assertOnlineSelling();
  const parsed = linesSchema.safeParse(raw);
  const lines = parsed.success ? await hydrateLines(parsed.data) : [];
  const subtotal = lines.reduce((n, l) => n + l.price * l.quantity, 0);
  return { lines, ...computeTotals(subtotal, method === "WHITE_GLOVE" ? "WHITE_GLOVE" : "STANDARD") };
}
