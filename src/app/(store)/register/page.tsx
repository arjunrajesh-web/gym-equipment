import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/auth-forms";

export const metadata: Metadata = { title: "Create account", robots: { index: false } };

export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const { callbackUrl } = await searchParams;
  const cb = typeof callbackUrl === "string" && callbackUrl.startsWith("/") && !callbackUrl.startsWith("//") ? callbackUrl : "/account";
  if (await getCurrentUser()) redirect(cb);
  return (
    <AuthShell eyebrow="Account" lead="Create an account." rest="Track orders and save your space." image="https://images.unsplash.com/photo-1786204413545-cc7f6d87a112">
      <RegisterForm callbackUrl={cb} />
    </AuthShell>
  );
}
