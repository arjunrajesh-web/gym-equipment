"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { site } from "@/config/site";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { computeTotals } from "@/lib/pricing";
import { generateOrderNumber, markOrderPaid } from "@/lib/orders";
import { getPaymentProvider } from "@/lib/payments";
import { rateLimit } from "@/lib/rate-limit";
import { canAccessOrder, grantOrderAccess } from "@/lib/order-access";
import { assertOnlineSelling } from "@/lib/selling";

const checkoutSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  fullName: z.string().trim().min(2, "Enter your full name").max(80),
  phone: z.string().trim().min(6, "Enter a phone number for delivery").max(30),
  line1: z.string().trim().min(3, "Enter your street address").max(120),
  line2: z.string().trim().max(120).optional().or(z.literal("")),
  city: z.string().trim().min(2, "Enter a city").max(60),
  state: z.string().trim().min(2, "Enter a state or region").max(60),
  postalCode: z.string().trim().min(3, "Enter a postal code").max(12),
  country: z.string().trim().min(2).max(60),
  deliveryMethod: z.enum(["STANDARD", "WHITE_GLOVE"]),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  saveAddress: z.boolean().optional(),
  items: z
    .array(z.object({ productId: z.string().min(1).max(40), quantity: z.number().int().min(1).max(site.commerce.maxQuantity) }))
    .min(1, "Your cart is empty")
    .max(50),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type CheckoutResult =
  | { ok: true; redirectUrl: string; external: boolean }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

export async function placeOrder(raw: unknown): Promise<CheckoutResult> {
  assertOnlineSelling();
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`checkout:${ip}`, 10, 60_000).ok) {
    return { ok: false, error: "Too many attempts. Please wait a minute and try again." };
  }

  const parsed = checkoutSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors };
  }
  const input = parsed.data;
  const user = await getCurrentUser();

  // Merge duplicate lines, then re-price everything from the database.
  const quantities = new Map<string, number>();
  for (const i of input.items) quantities.set(i.productId, (quantities.get(i.productId) ?? 0) + i.quantity);
  const products = await db.product.findMany({
    where: { id: { in: [...quantities.keys()] }, active: true },
    include: { images: { orderBy: { position: "asc" }, take: 1 } },
  });
  if (products.length !== quantities.size) {
    return { ok: false, error: "Some items in your cart are no longer available. Please review your cart." };
  }
  for (const p of products) {
    const q = quantities.get(p.id)!;
    if (p.stock < q) {
      return {
        ok: false,
        error: p.stock > 0 ? `Only ${p.stock} × ${p.name} left in stock. Please update your cart.` : `${p.name} has just sold out.`,
      };
    }
  }

  const subtotal = products.reduce((sum, p) => sum + p.price * quantities.get(p.id)!, 0);
  const totals = computeTotals(subtotal, input.deliveryMethod);
  const provider = getPaymentProvider();

  const order = await db.order.create({
    data: {
      number: generateOrderNumber(),
      userId: user?.id ?? null,
      email: input.email,
      status: "PENDING",
      currency: site.currency,
      ...totals,
      deliveryMethod: input.deliveryMethod,
      shipName: input.fullName,
      shipLine1: input.line1,
      shipLine2: input.line2 || null,
      shipCity: input.city,
      shipState: input.state,
      shipPostalCode: input.postalCode,
      shipCountry: input.country,
      shipPhone: input.phone,
      notes: input.notes || null,
      paymentProvider: provider.id,
      items: {
        create: products.map((p) => ({
          productId: p.id,
          name: p.name,
          modelCode: p.modelCode,
          image: p.images[0]?.url ?? "",
          unitPrice: p.price,
          quantity: quantities.get(p.id)!,
        })),
      },
      events: { create: { status: "PENDING", note: "Order placed. Awaiting payment." } },
    },
    include: { items: true },
  });

  if (user && input.saveAddress) {
    const count = await db.address.count({ where: { userId: user.id } });
    await db.address.create({
      data: {
        userId: user.id,
        fullName: input.fullName,
        line1: input.line1,
        line2: input.line2 || null,
        city: input.city,
        state: input.state,
        postalCode: input.postalCode,
        country: input.country,
        phone: input.phone,
        isDefault: count === 0,
      },
    });
  }

  try {
    const session = await provider.createCheckout({
      id: order.id,
      number: order.number,
      email: order.email,
      currency: order.currency,
      shipping: order.shipping,
      tax: order.tax,
      total: order.total,
      items: order.items,
    });
    await db.order.update({ where: { id: order.id }, data: { paymentRef: session.reference } });
    await grantOrderAccess(order.number);
    return { ok: true, redirectUrl: session.redirectUrl, external: session.redirectUrl.startsWith("http") };
  } catch (error) {
    console.error("Payment provider error", error);
    await db.orderEvent.create({ data: { orderId: order.id, status: "PENDING", note: "Payment could not be started." } });
    return { ok: false, error: "We couldn’t start the payment. Please try again in a moment." };
  }
}

/** Test-payment page actions (mock provider only). */
export async function completeMockPayment(formData: FormData) {
  assertOnlineSelling();
  const number = z.string().max(30).parse(formData.get("number"));
  const outcome = formData.get("outcome") === "success" ? "success" : "fail";
  const order = await db.order.findUnique({ where: { number } });
  if (!order || order.paymentProvider !== "mock" || !(await canAccessOrder(order))) redirect("/");

  if (outcome === "success") {
    await markOrderPaid(order.id, order.paymentRef ?? "mock");
    redirect(`/checkout/success?order=${order.number}`);
  }
  if (order.status === "PENDING") {
    await db.orderEvent.create({ data: { orderId: order.id, status: "PENDING", note: "Test payment declined." } });
  }
  redirect(`/checkout/pay/${order.number}?declined=1`);
}
