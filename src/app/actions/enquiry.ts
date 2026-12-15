"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";

export type EnquiryState = { ok?: boolean; error?: string; fieldErrors?: Record<string, string>; values?: Record<string, string> };

const schema = z.object({
  productId: z.string().min(1).max(40),
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z
    .string()
    .trim()
    .min(6, "Enter a phone number we can call")
    .max(30)
    .regex(/^[+\d\s()-]+$/, "Use digits, spaces, + ( ) or - only"),
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(120),
  city: z.string().trim().max(60).optional(),
  quantity: z.coerce.number().int().min(1, "At least 1").max(100, "For more than 100 units, mention it in the message"),
  message: z.string().trim().max(2000).optional(),
});

export async function submitEnquiry(_: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const values = Object.fromEntries([...formData.entries()].map(([k, v]) => [k, String(v)]));
  if (values.website) return { ok: true }; // honeypot: silently drop bots

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`enquiry:${ip}`, 8, 10 * 60_000).ok) return { error: "Too many enquiries. Please try again in a few minutes.", values };

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    return { fieldErrors, values };
  }
  const d = parsed.data;

  // Snapshot the product from the DB; never trust names sent by the client.
  const product = await db.product.findFirst({ where: { id: d.productId, active: true }, select: { id: true, name: true, modelCode: true } });
  if (!product) return { error: "This product is no longer available.", values };

  await db.enquiry.create({
    data: {
      productId: product.id,
      productName: product.name,
      modelCode: product.modelCode,
      name: d.name,
      phone: d.phone,
      email: d.email,
      city: d.city || null,
      quantity: d.quantity,
      message: d.message || null,
    },
  });
  return { ok: true };
}
