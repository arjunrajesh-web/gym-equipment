"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";

export type AddressState = { ok?: boolean; fieldErrors?: Record<string, string> };

const addressSchema = z.object({
  label: z.string().trim().max(30).default("Home"),
  fullName: z.string().trim().min(2, "Enter a name").max(80),
  line1: z.string().trim().min(3, "Enter a street address").max(120),
  line2: z.string().trim().max(120).optional(),
  city: z.string().trim().min(2, "Enter a city").max(60),
  state: z.string().trim().min(2, "Enter a state or region").max(60),
  postalCode: z.string().trim().min(3, "Enter a postal code").max(12),
  country: z.string().trim().min(2).max(60),
  phone: z.string().trim().min(6, "Enter a phone number").max(30),
});

export async function addAddress(_: AddressState, formData: FormData): Promise<AddressState> {
  const user = await requireUser("/account/addresses");
  const parsed = addressSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    return { fieldErrors };
  }
  const count = await db.address.count({ where: { userId: user.id } });
  if (count >= 10) return { fieldErrors: { line1: "You can save up to 10 addresses." } };
  await db.address.create({ data: { ...parsed.data, line2: parsed.data.line2 || null, userId: user.id, isDefault: count === 0 } });
  revalidatePath("/account/addresses");
  return { ok: true };
}

export async function deleteAddress(formData: FormData) {
  const user = await requireUser("/account/addresses");
  const id = z.string().max(40).parse(formData.get("id"));
  // Scope every mutation to the signed-in user (prevents editing someone else's row).
  await db.address.deleteMany({ where: { id, userId: user.id } });
  revalidatePath("/account/addresses");
}

export async function setDefaultAddress(formData: FormData) {
  const user = await requireUser("/account/addresses");
  const id = z.string().max(40).parse(formData.get("id"));
  const owned = await db.address.findFirst({ where: { id, userId: user.id } });
  if (!owned) return;
  await db.$transaction([
    db.address.updateMany({ where: { userId: user.id }, data: { isDefault: false } }),
    db.address.update({ where: { id }, data: { isDefault: true } }),
  ]);
  revalidatePath("/account/addresses");
}
