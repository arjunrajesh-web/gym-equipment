"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";

export async function toggleWishlist(formData: FormData) {
  const productId = z.string().min(1).max(40).parse(formData.get("productId"));
  const returnTo = z.string().startsWith("/").max(200).catch("/").parse(formData.get("returnTo"));
  const user = await getCurrentUser();
  if (!user) redirect(`/login?callbackUrl=${encodeURIComponent(returnTo)}`);

  const existing = await db.wishlistItem.findUnique({ where: { userId_productId: { userId: user.id, productId } } });
  if (existing) await db.wishlistItem.delete({ where: { id: existing.id } });
  else if (await db.product.findUnique({ where: { id: productId }, select: { id: true } }))
    await db.wishlistItem.create({ data: { userId: user.id, productId } });

  revalidatePath(returnTo);
  revalidatePath("/account/wishlist");
}
