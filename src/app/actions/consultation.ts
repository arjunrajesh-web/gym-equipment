"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";

export type ConsultationState = { ok?: boolean; error?: string; fieldErrors?: Record<string, string>; values?: Record<string, string> };

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  phone: z.string().trim().max(30).optional(),
  spaceType: z.enum(["HOME", "STUDIO", "HOTEL", "OTHER"]),
  roomSize: z.string().trim().max(60).optional(),
  focus: z.string().trim().max(60).optional(),
  budget: z.string().trim().max(60).optional(),
  message: z.string().trim().min(10, "Tell us a little about your space (10+ characters)").max(2000),
});

export async function requestConsultation(_: ConsultationState, formData: FormData): Promise<ConsultationState> {
  const values = Object.fromEntries([...formData.entries()].map(([k, v]) => [k, String(v)]));
  if (values.website) return { ok: true }; // honeypot

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`consult:${ip}`, 5, 10 * 60_000).ok) return { error: "Too many requests. Please try again later.", values };

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    return { fieldErrors, values };
  }
  const d = parsed.data;
  await db.consultationRequest.create({
    data: { ...d, phone: d.phone || null, roomSize: d.roomSize || null, focus: d.focus || null, budget: d.budget || null },
  });
  return { ok: true };
}
