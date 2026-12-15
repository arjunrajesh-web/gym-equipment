"use server";

import { AuthError } from "next-auth";
import { headers } from "next/headers";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { signIn, signOut } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";

export type AuthState = { error?: string; fieldErrors?: Record<string, string>; email?: string; name?: string };

/** Only allow same-site relative redirects. */
function safeCallback(value: FormDataEntryValue | null) {
  const v = typeof value === "string" ? value : "";
  return v.startsWith("/") && !v.startsWith("//") && !v.startsWith("/\\") ? v : "/account";
}

export async function login(_: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  try {
    await signIn("credentials", {
      email,
      password: String(formData.get("password") ?? ""),
      redirectTo: safeCallback(formData.get("callbackUrl")),
    });
    return {};
  } catch (error) {
    if (error instanceof AuthError) {
      const code = (error as AuthError & { code?: string }).code;
      return {
        email,
        error: code === "rate_limited" ? "Too many attempts. Please wait a few minutes." : "Incorrect email or password.",
      };
    }
    throw error; // includes the successful redirect
  }
}

const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  password: z
    .string()
    .min(8, "Use at least 8 characters")
    .max(200)
    .regex(/[A-Za-z]/, "Include at least one letter")
    .regex(/\d/, "Include at least one number"),
});

export async function register(_: AuthState, formData: FormData): Promise<AuthState> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`register:${ip}`, 5, 10 * 60_000).ok) return { error: "Too many attempts. Please try again later." };

  const raw = { name: formData.get("name"), email: formData.get("email"), password: formData.get("password") };
  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    return { fieldErrors, email: String(raw.email ?? ""), name: String(raw.name ?? "") };
  }
  const { name, email, password } = parsed.data;
  if (await db.user.findUnique({ where: { email } })) {
    return { email, name, fieldErrors: { email: "An account with this email already exists. Try signing in." } };
  }
  await db.user.create({ data: { name, email, passwordHash: await bcrypt.hash(password, 12) } });
  // Note: guest orders are NOT auto-linked by email — without email verification
  // that would let anyone claim another person's orders.

  await signIn("credentials", { email, password, redirectTo: safeCallback(formData.get("callbackUrl")) });
  return {};
}

export async function logout() {
  await signOut({ redirectTo: "/" });
}
