"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { ORDER_STATUSES } from "@/lib/order-status";
import { slugify } from "@/lib/utils";

export type AdminFormState = { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };

const money = z.coerce.number().min(0).max(1_000_000).transform((v) => Math.round(v * 100));

const productSchema = z.object({
  id: z.string().max(40).optional(),
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().max(90).optional(),
  modelCode: z.string().trim().toUpperCase().min(2).max(20),
  brand: z.string().trim().min(1).max(40),
  tagline: z.string().trim().min(5).max(160),
  description: z.string().trim().min(20).max(4000),
  price: money,
  compareAtPrice: z.union([z.literal(""), money]).optional(),
  stock: z.coerce.number().int().min(0).max(100000),
  categoryId: z.string().min(1, "Choose a category").max(40),
  useType: z.enum(["HOME", "STUDIO", "BOTH"]),
  dimensions: z.string().trim().max(120),
  materials: z.string().trim().max(200),
  images: z.string().max(5000),
  highlights: z.string().max(3000),
  specs: z.string().max(5000),
});

const lines = (s: string) =>
  s
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

export async function saveProduct(_: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const parsed = productSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    return { error: "Please fix the highlighted fields.", fieldErrors };
  }
  const d = parsed.data;

  const imageUrls = lines(d.images);
  if (imageUrls.length === 0) return { fieldErrors: { images: "Add at least one image URL" } };
  for (const url of imageUrls) {
    try {
      if (new URL(url).protocol !== "https:") throw new Error();
    } catch {
      return { fieldErrors: { images: `Not a valid https URL: ${url.slice(0, 60)}` } };
    }
  }
  const specs = lines(d.specs).map((l) => {
    const i = l.indexOf(":");
    return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : [l, ""];
  });
  const focusIds = formData.getAll("focusIds").map(String).slice(0, 10);
  const slug = slugify(d.slug || d.name);

  const clash = await db.product.findFirst({
    where: { OR: [{ slug }, { modelCode: d.modelCode }], NOT: d.id ? { id: d.id } : undefined },
  });
  if (clash) return { fieldErrors: clash.slug === slug ? { slug: "Slug already in use" } : { modelCode: "Model code already in use" } };

  const data = {
    name: d.name,
    slug,
    modelCode: d.modelCode,
    brand: d.brand,
    tagline: d.tagline,
    description: d.description,
    price: d.price,
    compareAtPrice: typeof d.compareAtPrice === "number" && d.compareAtPrice > 0 ? d.compareAtPrice : null,
    stock: d.stock,
    categoryId: d.categoryId,
    useType: d.useType,
    dimensions: d.dimensions,
    materials: d.materials,
    highlights: JSON.stringify(lines(d.highlights)),
    specs: JSON.stringify(specs),
    featured: formData.get("featured") === "on",
    isNew: formData.get("isNew") === "on",
    active: formData.get("active") === "on",
  };
  const images = imageUrls.map((url, position) => ({ url, position, alt: `${d.name} — ${d.tagline}` }));

  if (d.id) {
    await db.$transaction([
      db.productImage.deleteMany({ where: { productId: d.id } }),
      db.product.update({
        where: { id: d.id },
        data: { ...data, images: { create: images }, focuses: { set: focusIds.map((id) => ({ id })) } },
      }),
    ]);
  } else {
    await db.product.create({ data: { ...data, images: { create: images }, focuses: { connect: focusIds.map((id) => ({ id })) } } });
  }
  revalidatePath("/", "layout");
  redirect("/admin/products?saved=1");
}

const orderUpdateSchema = z.object({
  orderId: z.string().max(40),
  status: z.enum(ORDER_STATUSES),
  trackingCarrier: z.string().trim().max(60).optional(),
  trackingNumber: z.string().trim().max(60).optional(),
  note: z.string().trim().max(500).optional(),
});

export async function updateOrder(_: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const parsed = orderUpdateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Invalid update." };
  const d = parsed.data;
  const order = await db.order.findUnique({ where: { id: d.orderId }, include: { items: true } });
  if (!order) return { error: "Order not found." };
  if (order.status === "PENDING" && d.status !== "PENDING" && d.status !== "CANCELLED") {
    return { error: "This order hasn’t been paid yet. Payment confirmation moves it to “Order confirmed”." };
  }

  const statusChanged = d.status !== order.status;
  const trackingChanged =
    (d.trackingNumber || null) !== order.trackingNumber || (d.trackingCarrier || null) !== order.trackingCarrier;

  await db.$transaction(async (tx) => {
    await tx.order.update({
      where: { id: order.id },
      data: { status: d.status, trackingCarrier: d.trackingCarrier || null, trackingNumber: d.trackingNumber || null },
    });
    // Return stock when a paid order is cancelled.
    if (statusChanged && d.status === "CANCELLED" && order.status !== "PENDING") {
      for (const item of order.items) {
        if (item.productId) await tx.product.update({ where: { id: item.productId }, data: { stock: { increment: item.quantity } } });
      }
    }
    if (statusChanged || d.note || trackingChanged) {
      await tx.orderEvent.create({
        data: {
          orderId: order.id,
          status: d.status,
          note: d.note || (trackingChanged && d.trackingNumber ? `Tracking: ${d.trackingCarrier ?? ""} ${d.trackingNumber}`.trim() : null),
        },
      });
    }
  });
  revalidatePath(`/admin/orders/${order.id}`);
  revalidatePath("/admin/orders");
  return { ok: true };
}

export async function updateConsultation(formData: FormData) {
  await requireAdmin();
  const id = z.string().max(40).parse(formData.get("id"));
  const status = z.enum(["NEW", "CONTACTED", "CLOSED"]).parse(formData.get("status"));
  await db.consultationRequest.update({ where: { id }, data: { status } });
  revalidatePath("/admin/consultations");
}

export async function updateEnquiry(formData: FormData) {
  await requireAdmin();
  const id = z.string().max(40).parse(formData.get("id"));
  const status = z.enum(["NEW", "CONTACTED", "QUOTED", "CLOSED"]).parse(formData.get("status"));
  await db.enquiry.update({ where: { id }, data: { status } });
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
}
